# CHAOS.EXE — turn on the public chat

The public chat is built into `index.html`, but it needs a Supabase project before visitors can use it. This setup is a one-time job.

## 1. Create the database project

1. Go to [Supabase](https://supabase.com/) and sign in.
2. Create a new project. Keep its database password private.
3. Wait until the project has finished setting up.

## 2. Create the messages table

1. Open your Supabase project.
2. Choose **SQL Editor** → **New query**.
3. Copy all the SQL from `supabase-chat-setup.sql` in this repository.
4. Paste it into the editor and press **Run**.

This creates the shared public-room messages table. Row Level Security means visitors must be signed in to read or send messages, and each account can only send messages under its own user ID.

## 3. Copy the public connection details

In Supabase, open **Project Settings** → **API** (or **Data API / API Keys**, depending on the dashboard version).

Copy:
- **Project URL**
- **anon / publishable key** (not a secret or service-role key)

Never put a service-role key in this website or in GitHub.

## 4. Connect CHAOS.EXE

1. Open the published CHAOS.EXE website.
2. Open **Chat**.
3. Paste the Project URL and anon / publishable key into the connection fields.
4. Press **CONNECT CHAT**.
5. Create an account with an email, password and public username. If email confirmation is enabled, confirm the email, then log in.

The connection details are saved in that browser, so you normally only need to enter them once per device.

## 5. Test with two browsers

Open the website in two separate browsers/devices, create or log in to two accounts, and send a message from one. It should appear in the other chat automatically.

## Important

- This is one shared public room: signed-in visitors can read and post messages.
- Usernames are public. Do not use real full names, school names, phone numbers, addresses or other personal information.
- The chat is not moderated automatically. Add trusted moderation and reporting before promoting it widely.
- Supabase free-plan limits and email-confirmation settings may affect availability.
- Game progress, shop coins and inventory are still saved locally per browser; they are not shared account data yet.
