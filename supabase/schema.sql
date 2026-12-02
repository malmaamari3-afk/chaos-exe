-- CHAOS.EXE secure platform schema
-- Run in Supabase SQL Editor. Review policies before enabling public registration.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (char_length(username) between 3 and 20),
  display_name text not null default 'Operator' check (char_length(display_name) between 1 and 30),
  bio text not null default '' check (char_length(bio) <= 160),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.friend_requests (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references auth.users(id) on delete cascade,
  receiver_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted','declined','cancelled')),
  created_at timestamptz not null default now(),
  unique(sender_id, receiver_id),
  check (sender_id <> receiver_id)
);

create table if not exists public.friendships (
  user_low uuid not null references auth.users(id) on delete cascade,
  user_high uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(user_low,user_high),
  check (user_low < user_high)
);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now()
);

create table if not exists public.conversation_members (
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key(conversation_id,user_id)
);

create table if not exists public.direct_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);

create table if not exists public.public_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 500),
  moderation_status text not null default 'visible' check (moderation_status in ('visible','hidden','removed')),
  created_at timestamptz not null default now()
);

create table if not exists public.user_blocks (
  blocker_id uuid not null references auth.users(id) on delete cascade,
  blocked_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(blocker_id,blocked_id),
  check (blocker_id <> blocked_id)
);

create table if not exists public.user_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users(id) on delete cascade,
  reported_user_id uuid references auth.users(id) on delete set null,
  message_id uuid,
  reason text not null check (char_length(reason) between 3 and 500),
  status text not null default 'open' check (status in ('open','reviewing','resolved')),
  created_at timestamptz not null default now()
);

create table if not exists public.case_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  case_code text not null,
  progress jsonb not null default '{}'::jsonb,
  solved_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key(user_id,case_code)
);

create table if not exists public.game_scores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  game_code text not null,
  score integer not null check (score >= 0),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.friend_requests enable row level security;
alter table public.friendships enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_members enable row level security;
alter table public.direct_messages enable row level security;
alter table public.public_messages enable row level security;
alter table public.user_blocks enable row level security;
alter table public.user_reports enable row level security;
alter table public.case_progress enable row level security;
-- Keep reports attached to real chat messages when a message is reported.
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'user_reports_message_id_fkey'
      and conrelid = 'public.user_reports'::regclass
  ) then
    alter table public.user_reports
      add constraint user_reports_message_id_fkey
      foreign key (message_id) references public.public_messages(id) on delete set null;
  end if;
end;
$$;

alter table public.game_scores enable row level security;

-- SECURITY DEFINER helpers avoid recursive RLS checks on conversation membership.
create or replace function public.is_conversation_member(target_conversation uuid, target_user uuid default auth.uid())
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.conversation_members
    where conversation_id = target_conversation and user_id = target_user
  );
$$;

revoke all on function public.is_conversation_member(uuid, uuid) from public;
grant execute on function public.is_conversation_member(uuid, uuid) to authenticated;


-- Profiles: signed-in users can view basic profiles; only owners can edit theirs.
drop policy if exists "Profiles are viewable by signed-in users" on public.profiles;
create policy "Profiles are viewable by signed-in users" on public.profiles for select to authenticated using (true);
drop policy if exists "Users create their own profile" on public.profiles;
create policy "Users create their own profile" on public.profiles for insert to authenticated with check (auth.uid() = id);
drop policy if exists "Users update their own profile" on public.profiles;
create policy "Users update their own profile" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Friend requests: only sender/receiver can read; sender creates, receiver responds.
drop policy if exists "Participants read friend requests" on public.friend_requests;
create policy "Participants read friend requests" on public.friend_requests for select to authenticated using (auth.uid() in (sender_id, receiver_id));
drop policy if exists "Users send friend requests" on public.friend_requests;
create policy "Users send friend requests" on public.friend_requests for insert to authenticated with check (auth.uid() = sender_id and not exists (select 1 from public.user_blocks b where (b.blocker_id = receiver_id and b.blocked_id = auth.uid()) or (b.blocker_id = auth.uid() and b.blocked_id = receiver_id)));
drop policy if exists "Receiver responds to request" on public.friend_requests;
create policy "Receiver responds to request" on public.friend_requests for update to authenticated
using (auth.uid() = receiver_id and status = 'pending')
with check (
  auth.uid() = receiver_id
  and status in ('accepted','declined')
);

-- Prevent duplicate, reverse-pending, or excessive friend requests.
create or replace function public.guard_friend_request_insert()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.created_at := now();
  if exists (
    select 1 from public.friendships f
    where f.user_low = least(new.sender_id, new.receiver_id)
      and f.user_high = greatest(new.sender_id, new.receiver_id)
  ) then
    raise exception 'You are already connected';
  end if;
  if exists (
    select 1 from public.friend_requests r
    where r.status = 'pending'
      and r.sender_id = new.receiver_id
      and r.receiver_id = new.sender_id
  ) then
    raise exception 'There is already a pending request from this user';
  end if;
  if (
    select count(*) from public.friend_requests r
    where r.sender_id = new.sender_id
      and r.created_at > now() - interval '1 hour'
  ) >= 10 then
    raise exception 'Friend request limit reached. Try again later';
  end if;
  return new;
end;
$$;

revoke all on function public.guard_friend_request_insert() from public;
drop trigger if exists guard_friend_request_insert on public.friend_requests;
create trigger guard_friend_request_insert
before insert on public.friend_requests
for each row execute function public.guard_friend_request_insert();

-- Accepting a request creates one canonical friendship row automatically.
create or replace function public.create_friendship_after_accept()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if old.status = 'pending' and new.status = 'accepted' then
    insert into public.friendships(user_low,user_high)
    values (least(new.sender_id,new.receiver_id), greatest(new.sender_id,new.receiver_id))
    on conflict do nothing;
  end if;
  return new;
end;
$$;

drop trigger if exists friend_request_acceptance on public.friend_requests;
create trigger friend_request_acceptance
after update of status on public.friend_requests
for each row execute function public.create_friendship_after_accept();

-- Prevent participants from rewriting the sender, recipient, or creation time
-- while responding to a friend request.
create or replace function public.protect_friend_request_fields()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.id <> old.id
     or new.sender_id <> old.sender_id
     or new.receiver_id <> old.receiver_id
     or new.created_at <> old.created_at then
    raise exception 'Friend request identity fields cannot be changed';
  end if;
  if old.status <> 'pending' then
    raise exception 'Only pending friend requests can be updated';
  end if;
  return new;
end;
$$;

drop trigger if exists protect_friend_request_fields on public.friend_requests;
create trigger protect_friend_request_fields
before update on public.friend_requests
for each row execute function public.protect_friend_request_fields();

-- Friendship rows are visible only to either member.
drop policy if exists "Friends see their friendship rows" on public.friendships;
create policy "Friends see their friendship rows" on public.friendships for select to authenticated using (auth.uid() in (user_low,user_high));

-- Conversation membership controls all private conversation access.
drop policy if exists "Members view their conversations" on public.conversations;
create policy "Members view their conversations" on public.conversations for select to authenticated using (public.is_conversation_member(id, auth.uid()));
drop policy if exists "Members view conversation members" on public.conversation_members;
create policy "Members view conversation members" on public.conversation_members for select to authenticated using (public.is_conversation_member(conversation_id, auth.uid()));
drop policy if exists "Members read direct messages" on public.direct_messages;
create policy "Members read direct messages" on public.direct_messages for select to authenticated using (public.is_conversation_member(direct_messages.conversation_id, auth.uid()));
drop policy if exists "Members send direct messages" on public.direct_messages;
create policy "Members send direct messages" on public.direct_messages for insert to authenticated
with check (
  auth.uid() = sender_id
  and public.is_conversation_member(direct_messages.conversation_id, auth.uid())
  and (select count(*) from public.conversation_members members where members.conversation_id = direct_messages.conversation_id) = 2
  and exists (
    select 1 from public.conversation_members recipient
    where recipient.conversation_id = direct_messages.conversation_id
      and recipient.user_id <> auth.uid()
      and exists (
        select 1 from public.friendships f
        where f.user_low = least(auth.uid(), recipient.user_id)
          and f.user_high = greatest(auth.uid(), recipient.user_id)
      )
      and not exists (
        select 1 from public.user_blocks b
        where (b.blocker_id = auth.uid() and b.blocked_id = recipient.user_id)
           or (b.blocker_id = recipient.user_id and b.blocked_id = auth.uid())
      )
  )
);

-- Create or reuse a private one-to-one conversation only between accepted friends.
-- Membership rows are created inside this SECURITY DEFINER function; clients do not
-- receive direct INSERT permissions on conversation_members.
create or replace function public.create_direct_conversation(target_user uuid)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  current_user_id uuid := auth.uid();
  conversation_id uuid;
begin
  if current_user_id is null then
    raise exception 'Sign in is required';
  end if;
  if target_user is null or target_user = current_user_id then
    raise exception 'Choose another user';
  end if;
  if not exists (
    select 1 from public.friendships f
    where f.user_low = least(current_user_id, target_user)
      and f.user_high = greatest(current_user_id, target_user)
  ) then
    raise exception 'You must be friends before starting a private conversation';
  end if;
  if exists (
    select 1 from public.user_blocks b
    where (b.blocker_id = current_user_id and b.blocked_id = target_user)
       or (b.blocker_id = target_user and b.blocked_id = current_user_id)
  ) then
    raise exception 'This conversation is unavailable';
  end if;

  select c.id into conversation_id
  from public.conversations c
  where public.is_conversation_member(c.id, current_user_id)
    and public.is_conversation_member(c.id, target_user)
    and (select count(*) from public.conversation_members m where m.conversation_id = c.id) = 2
  order by c.created_at desc
  limit 1;

  if conversation_id is null then
    insert into public.conversations default values returning id into conversation_id;
    insert into public.conversation_members(conversation_id, user_id)
    values (conversation_id, current_user_id), (conversation_id, target_user);
  end if;

  return conversation_id;
end;
$$;

revoke all on function public.create_direct_conversation(uuid) from public;
grant execute on function public.create_direct_conversation(uuid) to authenticated;

-- Server-side cooldown for private messages, per sender and conversation.
create or replace function public.enforce_direct_message_cooldown()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.created_at := now();
  if exists (
    select 1 from public.direct_messages m
    where m.sender_id = new.sender_id
      and m.conversation_id = new.conversation_id
      and m.created_at > now() - interval '2 seconds'
  ) then
    raise exception 'Please wait a moment before sending another message';
  end if;
  return new;
end;
$$;

revoke all on function public.enforce_direct_message_cooldown() from public;
drop trigger if exists direct_message_cooldown on public.direct_messages;
create trigger direct_message_cooldown
before insert on public.direct_messages
for each row execute function public.enforce_direct_message_cooldown();

-- Public chat: authenticated members only; moderation can hide content.
drop policy if exists "Read visible public messages" on public.public_messages;
create policy "Read visible public messages" on public.public_messages for select to authenticated
using (
  moderation_status = 'visible'
  and not exists (
    select 1 from public.user_blocks b
    where (b.blocker_id = auth.uid() and b.blocked_id = public_messages.user_id)
       or (b.blocker_id = public_messages.user_id and b.blocked_id = auth.uid())
  )
);
drop policy if exists "Send public messages" on public.public_messages;
create policy "Send public messages" on public.public_messages for insert to authenticated
with check (auth.uid() = user_id and moderation_status = 'visible');

-- Basic database-level public chat rate limit: one post per account every 4 seconds.
-- This is an anti-spam floor, not a replacement for moderation or abuse review.
create or replace function public.enforce_public_message_cooldown()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- Ignore client-supplied timestamps so the cooldown cannot be bypassed.
  new.created_at := now();
  if exists (
    select 1 from public.public_messages m
    where m.user_id = new.user_id
      and m.created_at > now() - interval '4 seconds'
  ) then
    raise exception 'Please wait a few seconds before sending another message';
  end if;
  return new;
end;
$$;

revoke all on function public.enforce_public_message_cooldown() from public;

drop trigger if exists public_message_cooldown on public.public_messages;
create trigger public_message_cooldown
before insert on public.public_messages
for each row execute function public.enforce_public_message_cooldown();

-- Blocking and reporting.
drop policy if exists "Users view blocks they created" on public.user_blocks;
create policy "Users view blocks they created" on public.user_blocks for select to authenticated using (auth.uid() = blocker_id);
drop policy if exists "Users create their own blocks" on public.user_blocks;
create policy "Users create their own blocks" on public.user_blocks for insert to authenticated with check (auth.uid() = blocker_id);
drop policy if exists "Users remove their own blocks" on public.user_blocks;
create policy "Users remove their own blocks" on public.user_blocks for delete to authenticated using (auth.uid() = blocker_id);
drop policy if exists "Users submit reports" on public.user_reports;
create policy "Users submit reports" on public.user_reports for insert to authenticated
with check (
  auth.uid() = reporter_id
  and status = 'open'
  and (reported_user_id is null or reported_user_id <> auth.uid())
  and (reported_user_id is not null or message_id is not null)
);
drop policy if exists "Users view their reports" on public.user_reports;
create policy "Users view their reports" on public.user_reports for select to authenticated using (auth.uid() = reporter_id);

-- Server-controlled report timestamps and a small anti-spam cooldown.
create or replace function public.enforce_report_cooldown()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.created_at := now();
  if exists (
    select 1 from public.user_reports r
    where r.reporter_id = new.reporter_id
      and r.created_at > now() - interval '30 seconds'
  ) then
    raise exception 'Please wait before submitting another report';
  end if;
  return new;
end;
$$;

revoke all on function public.enforce_report_cooldown() from public;
drop trigger if exists user_report_cooldown on public.user_reports;
create trigger user_report_cooldown
before insert on public.user_reports
for each row execute function public.enforce_report_cooldown();

-- Personal progress and scores.
drop policy if exists "Users manage their own case progress" on public.case_progress;
create policy "Users manage their own case progress" on public.case_progress for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users read their own scores" on public.game_scores;
create policy "Users read their own scores" on public.game_scores for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Users submit their own scores" on public.game_scores;
create policy "Users submit their own scores" on public.game_scores for insert to authenticated with check (auth.uid() = user_id);

-- Query indexes for chat, friend requests and player progress.
create index if not exists direct_messages_conversation_created_idx on public.direct_messages(conversation_id, created_at desc);
create index if not exists public_messages_created_idx on public.public_messages(created_at desc) where moderation_status = 'visible';
create index if not exists friend_requests_receiver_status_idx on public.friend_requests(receiver_id, status, created_at desc);
create index if not exists friend_requests_sender_status_idx on public.friend_requests(sender_id, status, created_at desc);
create index if not exists friend_requests_sender_created_idx on public.friend_requests(sender_id, created_at desc);
create index if not exists game_scores_user_game_created_idx on public.game_scores(user_id, game_code, created_at desc);
create index if not exists user_reports_status_created_idx on public.user_reports(status, created_at desc);

-- Never expose service-role keys in the browser. Configure storage policies separately
-- before enabling avatar uploads. Add moderator-only server-side tools before public launch.
