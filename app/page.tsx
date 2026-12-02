"use client";

import { useEffect, useState } from "react";
import {
  Activity, Search, Compass, FolderLock, Gamepad2, Users, MessageCircle,
  Trophy, Settings, Bell, ChevronRight, LockKeyhole, Sparkles, Menu, X,
  ArrowUpRight, Terminal, Radio, UserRound, Plus, ShieldCheck
} from "lucide-react";

type Section = "overview" | "discover" | "cases" | "games" | "community" | "messages" | "profile";

const nav: { id: Section; label: string; icon: typeof Compass; tag?: string }[] = [
  { id: "overview", label: "Overview", icon: Activity },
  { id: "discover", label: "Explore", icon: Compass },
  { id: "cases", label: "Mystery files", icon: FolderLock, tag: "08" },
  { id: "games", label: "Game vault", icon: Gamepad2 },
  { id: "community", label: "Community", icon: Users },
  { id: "messages", label: "Messages", icon: MessageCircle },
  { id: "profile", label: "My profile", icon: UserRound }
];

const cases = [
  { code: "CASE_001", title: "The Vanishing Frequency", level: "CLASSIFIED", type: "AUDIO / SIGNAL", color: "pink", status: "OPEN" },
  { code: "CASE_002", title: "Room 0 Never Existed", level: "RESTRICTED", type: "ARCHITECTURE", color: "cyan", status: "OPEN" },
  { code: "CASE_003", title: "The 3:17 Protocol", level: "CLASSIFIED", type: "TIMELINE", color: "violet", status: "OPEN" },
  { code: "CASE_004", title: "The Empty Inbox", level: "RESTRICTED", type: "DATA / ARCHIVE", color: "pink", status: "OPEN" },
  { code: "CASE_005", title: "The Borrowed Shadow", level: "CLASSIFIED", type: "IMAGE / TIMELINE", color: "cyan", status: "OPEN" },
  { code: "CASE_006", title: "The Silent Platform", level: "RESTRICTED", type: "TRANSIT / AUDIO", color: "violet", status: "OPEN" },
  { code: "CASE_007", title: "The Glass Archive", level: "CLASSIFIED", type: "DOCUMENT / TIMELINE", color: "pink", status: "OPEN" },
  { code: "CASE_008", title: "The Unsent Broadcast", level: "CLASSIFIED", type: "VIDEO / SCHEDULING", color: "cyan", status: "OPEN" }
];

const games = [
  { name: "Signal Lost", genre: "PUZZLE / LOGIC", symbol: "⌁", tone: "pink", description: "Trace a broken transmission through an abandoned network." },
  { name: "Neon Drift", genre: "ARCADE / RACING", symbol: "↗", tone: "cyan", description: "A fast, precision-based neon driving challenge." },
  { name: "Memory Grid", genre: "STRATEGY", symbol: "▦", tone: "violet", description: "Read the pattern. Remember the sequence. Beat the grid." },
  { name: "Cipher Sprint", genre: "WORD / CODE", symbol: "⌘", tone: "pink", description: "Crack the hidden five-letter word before your attempts run out." },
  { name: "Gridlock", genre: "MAZE / LOGIC", symbol: "▤", tone: "cyan", description: "Navigate a sealed 4×4 facility and find the exit." },
  { name: "Logic Pulse", genre: "NUMBER / PATTERN", symbol: "∿", tone: "violet", description: "Spot the hidden rule and complete the number sequence." },
  { name: "Word Reactor", genre: "WORD / SPEED", symbol: "⤨", tone: "pink", description: "Unscramble mixed-up letters and build your streak." },
  { name: "Grid Duel", genre: "STRATEGY / VS CPU", symbol: "⊞", tone: "cyan", description: "Play a tactical 3×3 match against the archive AI." },
  { name: "Connect Four", genre: "STRATEGY / TWO PLAYER", symbol: "◉", tone: "violet", description: "Drop discs, plan ahead and connect four in a row." },
  { name: "Pixel Logic", genre: "NONOGRAM / LOGIC", symbol: "▦", tone: "pink", description: "Solve three row-and-column picture puzzles." },
  { name: "Slide Shift", genre: "SLIDING / LOGIC", symbol: "▣", tone: "cyan", description: "Reorder a scrambled number grid using careful moves." }
];

export default function Home() {
  const [section, setSection] = useState<Section>("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  const [profileName, setProfileName] = useState("NEW_OPERATOR");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [bio, setBio] = useState("Exploring the unknown.");
  const [editing, setEditing] = useState(false);
  const [memorySequence, setMemorySequence] = useState<number[]>([]);
  const [memoryInput, setMemoryInput] = useState<number[]>([]);
  const [memoryShowing, setMemoryShowing] = useState(false);
  const [memoryPlaying, setMemoryPlaying] = useState(false);
  const [memoryMessage, setMemoryMessage] = useState("Press start to play.");
  const [memoryRound, setMemoryRound] = useState(1);
  const [memoryLit, setMemoryLit] = useState<number[]>([]);
  const [activeCase, setActiveCase] = useState<number | null>(null);
  const [clueStep, setClueStep] = useState(0);
  const [caseAnswer, setCaseAnswer] = useState("");
  const [networkAnswer, setNetworkAnswer] = useState("");
  const [finalDossierSolved, setFinalDossierSolved] = useState(false);
  const [signalCode, setSignalCode] = useState("417");
  const [signalGuess, setSignalGuess] = useState("");
  const [signalTries, setSignalTries] = useState<string[]>([]);
  const [signalSolved, setSignalSolved] = useState(false);
  const [signalMessage, setSignalMessage] = useState("Decode the 3-digit signal. You have 6 attempts.");
  const [driftLane, setDriftLane] = useState(1);
  const [driftObstacle, setDriftObstacle] = useState(0);
  const [driftScore, setDriftScore] = useState(0);
  const [driftActive, setDriftActive] = useState(false);
  const [driftMessage, setDriftMessage] = useState("Start a run, then switch lanes to avoid the incoming block.");
  const [solvedCases, setSolvedCases] = useState<string[]>([]);
  const [gamesPlayed, setGamesPlayed] = useState(0);
  const [bestMemoryRound, setBestMemoryRound] = useState(0);
  const [bestDriftScore, setBestDriftScore] = useState(0);
  const [cipherWord, setCipherWord] = useState("NEXUS");
  const [cipherGuess, setCipherGuess] = useState("");
  const [cipherGuesses, setCipherGuesses] = useState<string[]>([]);
  const [cipherMessage, setCipherMessage] = useState("Start a cipher to begin.");
  const [cipherActive, setCipherActive] = useState(false);
  const [cipherSolved, setCipherSolved] = useState(false);
  const [mazePosition, setMazePosition] = useState(0);
  const [mazeMoves, setMazeMoves] = useState(0);
  const [mazeActive, setMazeActive] = useState(false);
  const [mazeWon, setMazeWon] = useState(false);
  const [mazeMessage, setMazeMessage] = useState("Navigate the grid. Reach the exit without stepping into a locked cell.");
  const [pulseSequence, setPulseSequence] = useState<number[]>([3, 6, 9, 12]);
  const [pulseAnswer, setPulseAnswer] = useState(15);
  const [pulseOptions, setPulseOptions] = useState<number[]>([14, 15, 16, 18]);
  const [pulseScore, setPulseScore] = useState(0);
  const [bestPulseScore, setBestPulseScore] = useState(0);
  const [pulseMessage, setPulseMessage] = useState("Find the missing number in the sequence.");
  const [pulseActive, setPulseActive] = useState(false);
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [scrambleWord, setScrambleWord] = useState("PLANET");
  const [scrambleLetters, setScrambleLetters] = useState("P L A N E T");
  const [scrambleGuess, setScrambleGuess] = useState("");
  const [scrambleScore, setScrambleScore] = useState(0);
  const [bestScrambleScore, setBestScrambleScore] = useState(0);
  const [scrambleMessage, setScrambleMessage] = useState("Unscramble the letters to reveal the hidden word.");
  const [scrambleActive, setScrambleActive] = useState(false);
  const [duelBoard, setDuelBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [duelResult, setDuelResult] = useState("");
  const [duelWins, setDuelWins] = useState(0);
  const [fourBoard, setFourBoard] = useState<(string | null)[]>(Array(42).fill(null));
  const [fourTurn, setFourTurn] = useState<"R" | "Y">("R");
  const [fourResult, setFourResult] = useState("Red moves first. Connect four discs to win.");
  const [fourWins, setFourWins] = useState({ R: 0, Y: 0 });
  const [pixelCells, setPixelCells] = useState<boolean[]>(Array(25).fill(false));
  const [pixelSolved, setPixelSolved] = useState(false);
  const [pixelMessage, setPixelMessage] = useState("Use the row and column clues to reveal the hidden 5×5 picture.");
  const [pixelWins, setPixelWins] = useState(0);
  const [pixelLevel, setPixelLevel] = useState(0);
  const [pixelSolvedLevels, setPixelSolvedLevels] = useState<number[]>([]);
  const [slideBoard, setSlideBoard] = useState<number[]>([1,2,3,4,5,6,7,8,0]);
  const [slideMoves, setSlideMoves] = useState(0);
  const [slideWins, setSlideWins] = useState(0);
  const [slideMessage, setSlideMessage] = useState("Arrange the tiles from 1 to 8. The empty space belongs at the end.");
  const pixelPuzzles = [
    { name: "SIGNAL", solution: ["01110","11011","11111","01110","00100"].join(""), rows: ["3","2 2","5","3","1"], cols: ["2","4","1 3","4","2"] },
    { name: "DIAMOND", solution: ["00100","01110","11111","01110","00100"].join(""), rows: ["1","3","5","3","1"], cols: ["1","3","5","3","1"] },
    { name: "ARROW", solution: ["00100","01110","11111","00100","00100"].join(""), rows: ["1","3","5","1","1"], cols: ["1","2","5","2","1"] }
  ];
  const pixelPuzzle = pixelPuzzles[pixelLevel % pixelPuzzles.length];

  useEffect(() => {
    const saved = localStorage.getItem("chaos-exe-profile");
    if (saved) {
      try {
        const profile = JSON.parse(saved) as { name?: string; bio?: string; avatar?: string };
        if (profile.name) setProfileName(profile.name);
        if (typeof profile.bio === "string") setBio(profile.bio);
        if (typeof profile.avatar === "string") setAvatarUrl(profile.avatar);
      } catch { localStorage.removeItem("chaos-exe-profile"); }
    }
    const progress = localStorage.getItem("chaos-exe-progress");
    if (progress) {
      try {
        const savedProgress = JSON.parse(progress) as {
          solvedCases?: unknown; gamesPlayed?: unknown;
          bestMemoryRound?: unknown; bestDriftScore?: unknown; bestPulseScore?: unknown; bestScrambleScore?: unknown; finalDossierSolved?: unknown; duelWins?: unknown; fourWins?: unknown; pixelWins?: unknown; pixelSolvedLevels?: unknown; slideWins?: unknown;
        };
        if (Array.isArray(savedProgress.solvedCases)) {
          setSolvedCases(savedProgress.solvedCases.filter((value): value is string => typeof value === "string"));
        }
        if (typeof savedProgress.gamesPlayed === "number" && Number.isFinite(savedProgress.gamesPlayed)) setGamesPlayed(Math.max(0, savedProgress.gamesPlayed));
        if (typeof savedProgress.bestMemoryRound === "number" && Number.isFinite(savedProgress.bestMemoryRound)) setBestMemoryRound(Math.max(0, savedProgress.bestMemoryRound));
        if (typeof savedProgress.bestDriftScore === "number" && Number.isFinite(savedProgress.bestDriftScore)) setBestDriftScore(Math.max(0, savedProgress.bestDriftScore));
        if (typeof savedProgress.bestPulseScore === "number" && Number.isFinite(savedProgress.bestPulseScore)) setBestPulseScore(Math.max(0, savedProgress.bestPulseScore));
        if (typeof savedProgress.bestScrambleScore === "number" && Number.isFinite(savedProgress.bestScrambleScore)) setBestScrambleScore(Math.max(0, savedProgress.bestScrambleScore));
        if (savedProgress.finalDossierSolved === true) setFinalDossierSolved(true);
        if (typeof savedProgress.pixelWins === "number" && Number.isFinite(savedProgress.pixelWins)) setPixelWins(Math.max(0, savedProgress.pixelWins));
        if (Array.isArray(savedProgress.pixelSolvedLevels)) setPixelSolvedLevels([...new Set(savedProgress.pixelSolvedLevels.filter((v): v is number => Number.isInteger(v) && v >= 0 && v < 3))]);
        if (typeof savedProgress.slideWins === "number" && Number.isFinite(savedProgress.slideWins)) setSlideWins(Math.max(0, savedProgress.slideWins));
        if (typeof savedProgress.duelWins === "number" && Number.isFinite(savedProgress.duelWins)) setDuelWins(Math.max(0, savedProgress.duelWins));
        if (savedProgress.fourWins && typeof savedProgress.fourWins === "object") { const wins=savedProgress.fourWins as {R?:unknown;Y?:unknown}; setFourWins({R:typeof wins.R==="number"&&Number.isFinite(wins.R)?Math.max(0,wins.R):0,Y:typeof wins.Y==="number"&&Number.isFinite(wins.Y)?Math.max(0,wins.Y):0}); }
      } catch { localStorage.removeItem("chaos-exe-progress"); }
    }
    setProgressLoaded(true);
  }, []);

  useEffect(() => {
    if (!progressLoaded) return;
    localStorage.setItem("chaos-exe-progress", JSON.stringify({ solvedCases, gamesPlayed, bestMemoryRound, bestDriftScore, bestPulseScore, bestScrambleScore, finalDossierSolved, duelWins, fourWins, pixelWins, pixelSolvedLevels, slideWins }));
  }, [progressLoaded, solvedCases, gamesPlayed, bestMemoryRound, bestDriftScore, bestPulseScore, bestScrambleScore, finalDossierSolved, duelWins, fourWins, pixelWins, pixelSolvedLevels, slideWins]);

  const startPulse = (message = "Find the missing number in the sequence.", continuing = false) => {
    if (!continuing) {
      setPulseScore(0);
      setGamesPlayed(value => value + 1);
    }
    const start = 2 + Math.floor(Math.random() * 8);
    const step = 2 + Math.floor(Math.random() * 9);
    const sequence = [start, start + step, start + step * 2, start + step * 3];
    const answer = start + step * 4;
    const options = Array.from(new Set([answer, answer + step, answer - step, answer + (Math.random() < 0.5 ? 2 : -2)])).sort(() => Math.random() - 0.5);
    while (options.length < 4) options.push(answer + options.length + 2);
    setPulseSequence(sequence);
    setPulseAnswer(answer);
    setPulseOptions(options.slice(0, 4));
    setPulseMessage(message);
    setPulseActive(true);
  };
  const scrambleWords = ["PLANET","PUZZLE","SIGNAL","ORBIT","GALAXY","MYSTERY","CIPHER","NEBULA","ROCKET","COSMOS"];
  const startScramble = () => {
    const word = scrambleWords[Math.floor(Math.random() * scrambleWords.length)];
    const letters = word.split("");
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    if (letters.join("") === word) letters.reverse();
    setScrambleWord(word);
    setScrambleLetters(letters.join(" "));
    setScrambleGuess("");
    setScrambleScore(0);
    setScrambleMessage("Unscramble the letters to reveal the hidden word.");
    setScrambleActive(true);
    setGamesPlayed(value => value + 1);
  };
  const submitScramble = () => {
    if (!scrambleActive) return;
    if (scrambleGuess.trim().toUpperCase() === scrambleWord) {
      setScrambleScore(value => { const next = value + 1; setBestScrambleScore(best => Math.max(best, next)); return next; });
      const word = scrambleWords[Math.floor(Math.random() * scrambleWords.length)];
      const letters = word.split("");
      for (let i = letters.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [letters[i], letters[j]] = [letters[j], letters[i]];
      }
      if (letters.join("") === word) letters.reverse();
      setScrambleWord(word);
      setScrambleLetters(letters.join(" "));
      setScrambleGuess("");
      setScrambleMessage("Correct! New word unlocked.");
    } else {
      setScrambleMessage("Not quite — check every letter and try again.");
    }
  };

  const answerPulse = (value: number) => {
    if (!pulseActive) return;
    if (value === pulseAnswer) {
      const nextScore = pulseScore + 1;
      setPulseScore(nextScore);
      setBestPulseScore(best => Math.max(best, nextScore));
      startPulse("Correct! New sequence — keep the streak going.", true);
    } else {
      setPulseMessage("Not quite. Look at the difference between each number, then try again.");
    }
  };

  const startDuel = () => { setDuelBoard(Array(9).fill(null)); setDuelResult("Your move — you are X."); setGamesPlayed(value => value + 1); };
  const startFour = () => { setFourBoard(Array(42).fill(null)); setFourTurn("R"); setFourResult("Red moves first. Connect four discs to win."); setGamesPlayed(value => value + 1); };
  const slideSolved = slideBoard.every((value,index)=>value===((index+1)%9));
  const startSlide = () => {
    let board=[1,2,3,4,5,6,7,8,0]; let previous=-1;
    for(let step=0;step<90;step++){
      const empty=board.indexOf(0); const candidates=[empty-3,empty+3,...(empty%3>0?[empty-1]:[]),...(empty%3<2?[empty+1]:[])].filter(index=>index>=0&&index<9&&Math.abs(Math.floor(index/3)-Math.floor(empty/3))+Math.abs(index%3-empty%3)===1&&index!==previous);
      const chosen=candidates[Math.floor(Math.random()*candidates.length)]; [board[empty],board[chosen]]=[board[chosen],board[empty]]; previous=empty;
    }
    setSlideBoard(board); setSlideMoves(0); setSlideMessage("Puzzle scrambled. Move one tile next to the empty space."); setGamesPlayed(value=>value+1);
  };
  const moveSlide = (index:number) => {
    if(slideSolved) return;
    const empty=slideBoard.indexOf(0);
    const adjacent=Math.abs(Math.floor(index/3)-Math.floor(empty/3))+Math.abs(index%3-empty%3)===1;
    if(!adjacent) return;
    const next=[...slideBoard]; [next[index],next[empty]]=[next[empty],next[index]];
    setSlideBoard(next); setSlideMoves(value=>value+1);
    if(next.every((value,i)=>value===((i+1)%9))){setSlideWins(value=>value+1);setSlideMessage("Solved! Every tile is back in order.");}
  };
  const startPixel = (nextLevel = false) => { if(nextLevel) setPixelLevel(level=>(level+1)%pixelPuzzles.length); setPixelCells(Array(25).fill(false)); setPixelSolved(false); setPixelMessage("Use the row and column clues to reveal the hidden 5×5 picture."); if(!nextLevel) setGamesPlayed(value => value + 1); };
  const togglePixel = (index: number) => { if(pixelSolved) return; setPixelCells(cells=>cells.map((v,i)=>i===index?!v:v)); };
  const checkPixel = () => { if(pixelCells.map(v=>v?"1":"0").join("")===pixelPuzzle.solution){setPixelSolved(true);setPixelSolvedLevels(levels=>levels.includes(pixelLevel)?levels:[...levels,pixelLevel]);setPixelWins(levels=>Math.max(levels,pixelSolvedLevels.includes(pixelLevel)?levels:levels+1));setPixelMessage("Pattern solved! You decoded the hidden pixel picture.");} else setPixelMessage("Not quite. Compare each row and column with its clue numbers."); };
  const fourWinner = (board: (string | null)[]) => { for (let r=0;r<6;r++) for(let c=0;c<7;c++){ const v=board[r*7+c]; if(!v) continue; for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){ const rr=r+dr*3, cc=c+dc*3; if(rr<0||rr>=6||cc<0||cc>=7) continue; if([1,2,3].every(n=>board[(r+dr*n)*7+c+dc*n]===v)) return v; } } return board.every(Boolean) ? "DRAW" : ""; };
  const dropFour = (column: number) => { if(fourResult.includes("wins")||fourResult.startsWith("Draw")) return; let row=-1; for(let r=5;r>=0;r--) if(!fourBoard[r*7+column]){row=r;break;} if(row<0) return; const next=[...fourBoard]; next[row*7+column]=fourTurn; const winner=fourWinner(next); setFourBoard(next); if(winner==="R"||winner==="Y"){setFourWins(w=>({...w,[winner]:w[winner]+1}));setFourResult(`${winner==="R"?"Red":"Yellow"} wins! Four connected.`);} else if(winner==="DRAW") setFourResult("Draw — the board is full."); else setFourTurn(fourTurn==="R"?"Y":"R"); };
  const duelWinner = (board: (string | null)[]) => { const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]; for (const [a,b,c] of lines) if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a]; return board.every(Boolean) ? "DRAW" : ""; };
  const duelMinimax = (board: (string | null)[], player: "X" | "O", depth = 0): { score: number; move: number } => { const result = duelWinner(board); if (result === "O") return { score: 10 - depth, move: -1 }; if (result === "X") return { score: depth - 10, move: -1 }; if (result === "DRAW") return { score: 0, move: -1 }; let best = { score: player === "O" ? -Infinity : Infinity, move: -1 }; for (let i = 0; i < 9; i++) { if (board[i] !== null) continue; const next = [...board]; next[i] = player; const score = duelMinimax(next, player === "O" ? "X" : "O", depth + 1).score; if ((player === "O" && score > best.score) || (player === "X" && score < best.score)) best = { score, move: i }; } return best; };
  const playDuel = (index: number) => { if (duelBoard[index] || duelResult.includes("wins") || duelResult.startsWith("Draw")) return; const next = [...duelBoard]; next[index] = "X"; let result = duelWinner(next); if (result === "X") { setDuelBoard(next); setDuelResult("You win! Nice strategy."); setDuelWins(value => value + 1); return; } if (result === "DRAW") { setDuelBoard(next); setDuelResult("Draw — start another round."); return; } const cpu = duelMinimax(next, "O").move; if (cpu >= 0) next[cpu] = "O"; result = duelWinner(next); setDuelBoard(next); setDuelResult(result === "O" ? "Archive AI wins. Try another round." : result === "DRAW" ? "Draw — start another round." : "Your move — you are X."); };

  const saveProfile = () => {
    localStorage.setItem("chaos-exe-profile", JSON.stringify({ name: profileName, bio, avatar: avatarUrl }));
    setEditing(false);
    setNotice("Profile saved on this device. Account sync is not connected yet.");
  };

  const query = search.trim().toLowerCase();
  const caseSearchIndex = [
    "CASE_001 The Vanishing Frequency AUDIO SIGNAL CLASSIFIED three-note signal 21:17 underground station station clock automated test beacon transmitter radio frequency",
    "CASE_002 Room 0 Never Existed ARCHITECTURE RESTRICTED fifth floor elevator maintenance sealed service level building plans",
    "CASE_003 The 3:17 Protocol TIMELINE CLASSIFIED timestamp Tuesday device clock archived computer backup files",
    "CASE_004 The Empty Inbox DATA ARCHIVE RESTRICTED mailbox replies midnight scheduled rule message headers hidden mailing list",
    "CASE_005 The Borrowed Shadow IMAGE TIMELINE CLASSIFIED photograph shadow direction clock tower cloudy metadata duplicate exposure",
    "CASE_006 The Silent Platform TRANSIT AUDIO RESTRICTED station announcement platform closed train arrival recording maintenance speaker",
    "CASE_007 The Glass Archive DOCUMENT TIMELINE CLASSIFIED library catalogue missing pages accession numbers ink printer ledger duplicate record",
    "CASE_008 The Unsent Broadcast VIDEO SCHEDULING CLASSIFIED blank studio camera tally light recording schedule delayed playback control room empty broadcast"
  ];
  const matchingCases = cases.filter((c,i) => `${c.code} ${c.title} ${c.type} ${c.level} ${caseSearchIndex[i]}`.toLowerCase().includes(query));
  const matchingGames = games.filter(g => `${g.name} ${g.genre} ${g.description}`.toLowerCase().includes(query));

  const achievements = [
    { title: "First discovery", detail: "Solve your first mystery case", unlocked: solvedCases.length >= 1 },
    { title: "Pattern hunter", detail: "Reach Memory Grid round 5", unlocked: bestMemoryRound >= 5 },
    { title: "Game explorer", detail: "Start your first game", unlocked: gamesPlayed >= 1 },
    { title: "Case collector", detail: "Solve 3 mystery cases", unlocked: solvedCases.length >= 3 },
    { title: "Archive complete", detail: "Solve all 8 current cases", unlocked: solvedCases.length >= 8 },
    { title: "Neon survivor", detail: "Reach a Drift score of 5", unlocked: bestDriftScore >= 5 },
    { title: "Sequence master", detail: "Get 10 Logic Pulse answers correct in one run", unlocked: bestPulseScore >= 10 },
    { title: "Zero Hour", detail: "Solve the final archive dossier", unlocked: finalDossierSolved },
    { title: "Tactical thinker", detail: "Win five Connect Four matches", unlocked: fourWins.R + fourWins.Y >= 5 },
    { title: "Pixel decoder", detail: "Solve all three Pixel Logic patterns", unlocked: pixelSolvedLevels.length === 3 },
    { title: "Tile tactician", detail: "Solve a Slide Shift puzzle", unlocked: slideWins > 0 }
  ];
  const unlockedAchievements = achievements.filter(item => item.unlocked);
  const operatorXp = solvedCases.length * 100 + gamesPlayed * 20 + bestMemoryRound * 15 + bestDriftScore * 10 + bestPulseScore * 8 + (fourWins.R + fourWins.Y) * 25 + duelWins * 30 + pixelWins * 50 + slideWins * 60 + unlockedAchievements.length * 75;
  const operatorRank = operatorXp >= 1200 ? "ELITE" : operatorXp >= 700 ? "SPECIALIST" : operatorXp >= 300 ? "OPERATIVE" : "RECRUIT";
  const nextRankXp = operatorXp >= 1200 ? 1200 : operatorXp >= 700 ? 1200 : operatorXp >= 300 ? 700 : 300;
  const currentRankFloor = operatorXp >= 1200 ? 1200 : operatorXp >= 700 ? 700 : operatorXp >= 300 ? 300 : 0;
  const rankProgress = Math.min(100, Math.round(((operatorXp - currentRankFloor) / Math.max(1, nextRankXp - currentRankFloor)) * 100));

  const go = (id: Section) => { setSection(id); setMobileOpen(false); setNotice(""); };

  const startDrift = () => { setGamesPlayed(v=>v+1); setDriftLane(1); setDriftObstacle(Math.floor(Math.random()*3)); setDriftScore(0); setDriftActive(true); setDriftMessage("Run active — dodge the block!"); };
  const moveDrift = (direction: number) => {
    if (!driftActive) return;
    const lane = Math.max(0, Math.min(2, driftLane + direction));
    const obstacle = Math.floor(Math.random()*3);
    if (lane === obstacle) { setBestDriftScore(v=>Math.max(v,driftScore)); setDriftLane(lane); setDriftObstacle(obstacle); setDriftActive(false); setDriftMessage(`Crash! You travelled ${driftScore} sectors. Start another run.`); }
    else { setDriftLane(lane); setDriftObstacle(obstacle); setDriftScore(v=>v+1); setDriftMessage("Clean dodge. Keep moving!"); }
  };

  const cipherWords = ["NEXUS","PIXEL","GHOST","LASER","CRYPT","VIRUS","SHIFT","QUEST","GLITCH","ORBIT"];
  const startMaze = () => { setGamesPlayed(v=>v+1); setMazePosition(0); setMazeMoves(0); setMazeActive(true); setMazeWon(false); setMazeMessage("Find the exit. The blocked cells are sealed."); };
  const moveMaze = (direction: number) => {
    if (!mazeActive || mazeWon) return;
    const row=Math.floor(mazePosition/4), col=mazePosition%4;
    const nextRow=row+(direction===0?-1:direction===1?1:0);
    const nextCol=col+(direction===2?-1:direction===3?1:0);
    if(nextRow<0 || nextRow>3 || nextCol<0 || nextCol>3) return;
    const next=nextRow*4+nextCol;
    if([2,4,9,10,13].includes(next)){setMazeMessage("That route is sealed. Try another direction.");return;}
    setMazePosition(next); setMazeMoves(v=>v+1);
    if(next===15){setMazeWon(true);setMazeActive(false);setMazeMessage("Exit reached! You escaped the grid.");}
    else setMazeMessage("Path clear. Keep moving toward the exit.");
  };

  const startCipher = () => { setGamesPlayed(v=>v+1); setCipherWord(cipherWords[Math.floor(Math.random()*cipherWords.length)]); setCipherGuess(""); setCipherGuesses([]); setCipherSolved(false); setCipherActive(true); setCipherMessage("A five-letter word is hidden. You have six attempts."); };
  const submitCipher = () => {
    const guess=cipherGuess.trim().toUpperCase();
    if (!cipherActive || guess.length!==5 || !/^[A-Z]{5}$/.test(guess)) return;
    const next=[...cipherGuesses,guess]; setCipherGuesses(next); setCipherGuess("");
    if (guess===cipherWord) { setCipherSolved(true); setCipherActive(false); setCipherMessage("Access granted. Cipher cracked!"); }
    else if (next.length>=6) { setCipherActive(false); setCipherMessage(`Access denied. The word was ${cipherWord}. Start another cipher.`); }
    else { const exact=[...guess].filter((letter,i)=>letter===cipherWord[i]).length; const present=[...guess].filter(letter=>cipherWord.includes(letter)).length; setCipherMessage(`${exact} letter(s) in the right place; ${present} letter(s) are in the word. ${6-next.length} attempts left.`); }
  };

  const startSignal = () => { setGamesPlayed(v=>v+1); setSignalCode(String(Math.floor(100 + Math.random() * 900))); setSignalGuess(""); setSignalTries([]); setSignalSolved(false); setSignalMessage("New signal received. Decode the 3-digit code in 6 attempts."); };

  const submitSignal = () => {
    if (!/^\\d{3}$/.test(signalGuess) || signalTries.length >= 6 || signalSolved) return;
    const guess = signalGuess;
    const next = [...signalTries, guess]; setSignalTries(next); setSignalGuess("");
    if (guess === signalCode) { setSignalSolved(true); setBestDriftScore(v=>v); setSignalMessage("Signal decoded! You cracked it."); }
    else if (next.length >= 6) setSignalMessage(`Signal lost. The code was ${signalCode}. Start a new signal to try again.`);
    else { const exact = [...guess].filter((digit,i)=>digit===signalCode[i]).length; const present = [...guess].filter(digit=>signalCode.includes(digit)).length; setSignalMessage(`${exact} digit(s) in the correct position; ${present} digit(s) appear in the code. Try again.`); }
  };

  const startMemory = () => {
    const next = [...Array(9).keys()].sort(() => Math.random() - 0.5).slice(0, 3);
    setMemorySequence(next); setMemoryInput([]); setMemoryLit(next); setMemoryShowing(true);
    setMemoryPlaying(true); setMemoryRound(1); setMemoryMessage("Memorise the glowing squares...");
    window.setTimeout(() => { setMemoryLit([]); setMemoryShowing(false); setMemoryMessage("Your turn — repeat the pattern."); }, 1400);
  };

  const tapMemory = (cell: number) => {
    if (!memoryPlaying || memoryShowing) return;
    const next = [...memoryInput, cell]; setMemoryInput(next);
    if (!memorySequence.includes(cell) || next.slice(0, -1).includes(cell)) {
      setMemoryPlaying(false); setMemoryMessage("Not quite! Press restart to try again."); return;
    }
    if (next.length === memorySequence.length) {
      const remaining = [...Array(9).keys()].filter(n => !memorySequence.includes(n));
      const extended = [...memorySequence, remaining[Math.floor(Math.random() * remaining.length)]];
      setMemorySequence(extended); setMemoryInput([]); setMemoryRound(r => { const nextRound = r + 1; setBestMemoryRound(best => Math.max(best, nextRound)); return nextRound; });
      setMemoryLit(extended); setMemoryShowing(true); setMemoryMessage("Correct! Memorise the longer pattern.");
      window.setTimeout(() => { setMemoryLit([]); setMemoryShowing(false); setMemoryMessage("Your turn — repeat the pattern."); }, 1400);
    }
  };
  const title = nav.find(n => n.id === section)?.label ?? "Overview";

  const comingSoon = (feature: string) => setNotice(feature + " will be connected when the secure account and database layer is installed. Nothing is being faked.");

  return (
    <main className="shell">
      <aside className={`sidebar ${mobileOpen ? "mobile-open" : ""}`}>
        <div className="brand"><div className="brand-mark">C<span>.</span></div><div><b>CHAOS<span>.EXE</span></b><small>THE UNOFFICIAL NETWORK</small></div><button className="mobile-close icon-btn" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18}/></button></div>
        <div className="workspace"><span className="online-dot"/> NETWORK STATUS <b>INITIALISING</b></div>
        <div className="nav-label">WORKSPACE</div>
        <nav>{nav.map(item => { const Icon = item.icon; return <button key={item.id} onClick={() => go(item.id)} className={`nav-item ${section === item.id ? "active" : ""}`}><Icon size={18}/><span>{item.label}</span>{item.tag && <small>{item.tag}</small>}</button>; })}</nav>
        <div className="sidebar-bottom"><div className="secure-card"><div className="secure-icon"><ShieldCheck size={17}/></div><b>Private by design</b><p>Account security and community controls are part of the build.</p></div><div className="version"><span>BUILD 0.1.0</span><span>© CHAOS.EXE</span></div></div>
      </aside>

      {mobileOpen && <button className="scrim" onClick={() => setMobileOpen(false)} aria-label="Close navigation"/>}

      <section className="main-area">
        <header className="topbar"><button className="mobile-menu icon-btn" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20}/></button><div className="breadcrumb">CHAOS.EXE <span>/</span> <b>{title.toUpperCase()}</b></div><div className="top-actions"><div className="status-pill"><span className="online-dot"/> SYSTEM ONLINE</div><button className="icon-btn" onClick={() => comingSoon("Notifications")} aria-label="Notifications"><Bell size={18}/></button><button className="avatar-mini" onClick={() => go("profile")}>N</button></div></header>

        <div className="content">
          {notice && <div className="notice"><LockKeyhole size={16}/><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss"><X size={16}/></button></div>}

          {section === "overview" && <>
            <div className="hero"><div className="hero-glow"/><div className="eyebrow"><span className="pulse"/> YOUR NEXT OBSESSION STARTS HERE</div><h1>ENTER THE<br/><em>UNKNOWN.</em></h1><p>A strange corner of the internet. Find hidden files, crack mysteries, play games and explore a world that keeps expanding.</p><div className="hero-actions"><button className="primary-btn" onClick={() => go("cases")}>Explore mysteries <ArrowUpRight size={17}/></button><button className="secondary-btn" onClick={() => go("games")}>Enter game vault <Gamepad2 size={17}/></button></div><div className="hero-code">SYS://CHAOS-NET <span>•</span> ACCESS LEVEL: GUEST</div><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-symbol">C<span>_</span></div></div>

            <div className="section-heading"><div><div className="eyebrow">YOUR PORTAL</div><h2>Pick your next move</h2></div><span className="muted">01 — 04</span></div>
            <div className="feature-grid">
              <button className="feature-card" onClick={() => go("cases")}><div className="feature-top"><span className="feature-icon pink"><FolderLock size={20}/></span><span className="arrow"><ArrowUpRight size={17}/></span></div><h3>Crack the mysteries</h3><p>Investigate strange cases, connect clues and uncover what is hidden.</p><div className="feature-foot">MYSTERY ARCHIVE <span>→</span></div></button>
              <button className="feature-card" onClick={() => go("games")}><div className="feature-top"><span className="feature-icon cyan"><Gamepad2 size={20}/></span><span className="arrow"><ArrowUpRight size={17}/></span></div><h3>Enter the game vault</h3><p>Discover challenges, puzzles and games built for the network.</p><div className="feature-foot">GAME LIBRARY <span>→</span></div></button>
              <button className="feature-card" onClick={() => go("discover")}><div className="feature-top"><span className="feature-icon violet"><Search size={20}/></span><span className="arrow"><ArrowUpRight size={17}/></span></div><h3>Search the network</h3><p>Look for files, topics and discoveries across CHAOS.EXE.</p><div className="feature-foot">NETWORK SEARCH <span>→</span></div></button>
              <button className="feature-card" onClick={() => go("community")}><div className="feature-top"><span className="feature-icon green"><Users size={20}/></span><span className="arrow"><ArrowUpRight size={17}/></span></div><h3>Find your people</h3><p>Build a profile, make friends and join the community safely.</p><div className="feature-foot">COMMUNITY HUB <span>→</span></div></button>
            </div>

            <div className="lower-grid"><div className="panel"><div className="panel-head"><div><div className="eyebrow">RECENTLY DISCOVERED</div><h3>Featured case files</h3></div><button className="text-btn" onClick={() => go("cases")}>View archive <ChevronRight size={15}/></button></div>{cases.slice(0,2).map(c => <button className="case-row" key={c.code} onClick={() => go("cases")}><div className={`file-icon ${c.color}`}><FolderLock size={18}/></div><div className="case-info"><b>{c.title}</b><small>{c.code} · {c.type}</small></div><span className={`case-status ${c.status === "LOCKED" ? "locked" : ""}`}>{c.status}</span><ChevronRight size={16} className="row-chevron"/></button>)}</div><div className="panel signal-panel"><div className="eyebrow">NETWORK ACTIVITY</div><div className="signal-number">08<span>+</span></div><h3>Signals detected</h3><p>More discoveries are waiting beyond the surface.</p><div className="signal-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="signal-foot"><Radio size={14}/> LIVE FEED CONNECTS IN A FUTURE UPDATE</div></div></div>
          </>}

          {section === "discover" && <><div className="page-intro"><div className="eyebrow">FIND SOMETHING STRANGE</div><h1>Explore <em>the network.</em></h1><p>Search across CHAOS.EXE. Full web search will be connected through a secure search service.</p></div><div className="search-box"><Search size={20}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search cases, games and discoveries..."/><kbd>ENTER</kbd></div><div className="panel"><div className="panel-head"><h3>{query ? "Search results" : "Explore categories"}</h3><span className="muted">{query ? `${matchingCases.length + matchingGames.length} MATCHES` : "SELECT A DESTINATION"}</span></div>{query ? <div className="category-list">{matchingCases.map(c => <button key={c.code} onClick={() => { const index=cases.findIndex(item=>item.code===c.code); setActiveCase(index); setClueStep(0); setCaseAnswer(""); go("cases"); }}><FolderLock/><span><b>{c.title}</b><small>{c.code} · {c.type} · open investigation</small></span><ChevronRight/></button>)}{matchingGames.map(g => <button key={g.name} onClick={() => go("games")}><Gamepad2/><span><b>{g.name}</b><small>{g.genre}</small></span><ChevronRight/></button>)}{matchingCases.length + matchingGames.length === 0 && <p className="muted">No matches in the current CHAOS.EXE archive. Try another search.</p>}</div> : <div className="category-list"><button onClick={() => go("cases")}><FolderLock/><span><b>Mystery archive</b><small>Cases, evidence and hidden files</small></span><ChevronRight/></button><button onClick={() => go("games")}><Gamepad2/><span><b>Game vault</b><small>Games and challenges</small></span><ChevronRight/></button><button onClick={() => comingSoon("Web-wide search")}><Search/><span><b>Web-wide search</b><small>External search integration</small></span><LockKeyhole/></button></div>}</div></>}

          {section === "cases" && <><div className="page-intro"><div className="eyebrow">ARCHIVE // ACCESS LEVEL 01</div><h1>The mystery <em>files.</em></h1><p>Every file is a piece of something bigger. Read carefully. Nothing is here by accident.</p></div><div className="archive-toolbar"><span><FolderLock size={16}/> {cases.length.toString().padStart(2,"0")} FILES INDEXED</span><span className="muted">SORT: NEWEST FIRST</span></div><div className="case-grid">{cases.map((c,i) => <button key={c.code} className="archive-card" onClick={() => { setActiveCase(i); setClueStep(0); setCaseAnswer(""); }}><div className="archive-card-top"><span className={`file-icon ${c.color}`}><FolderLock size={19}/></span><span className={`case-status ${solvedCases.includes(c.code) ? "solved" : c.status === "LOCKED" ? "locked" : ""}`}>{solvedCases.includes(c.code) ? "SOLVED" : c.status === "LOCKED" ? <><LockKeyhole size={11}/> LOCKED</> : c.status}</span></div><div className="eyebrow">{c.code} / {c.type}</div><h3>{c.title}</h3><p>{i === 0 ? "A signal appears at the same time every night. Nobody can identify its source." : i === 1 ? "A floor appears on three building plans. The building only has four floors." : i === 2 ? "A timestamp is appearing in files created years apart." : i === 3 ? "A mailbox receives replies to messages that were never sent." : i === 4 ? "A photograph shows a shadow pointing the wrong way. The image metadata seems ordinary." : i === 5 ? "A station announcement is recorded on a platform that has been closed for years." : i === 6 ? "A library catalogue lists a book never received, yet its checkout record appears every Friday." : "A studio broadcast appears online even though the recording room was empty."}</p><div className="archive-bottom"><span>{c.level}</span><ArrowUpRight size={17}/></div></button>)}</div><div className="panel" style={{marginTop:22}}><div className="panel-head"><div><div className="eyebrow">CROSS-CASE INTELLIGENCE</div><h3>Connections in the archive</h3></div><span className="muted">{solvedCases.length}/8 VERIFIED</span></div><p className="muted">Solve linked files to reveal what connects them. These links are saved with your case progress.</p><div className="category-list">{[{codes:["CASE_001","CASE_006"],title:"The three-note signal",detail:"The station beacon and the platform speaker test share an audio signature."},{codes:["CASE_003","CASE_007"],title:"The Tuesday backup",detail:"The restored computer and the catalogue integrity job both point to the same archive schedule."},{codes:["CASE_002","CASE_005"],title:"The maintenance record",detail:"The sealed service level and the movable display lamp appear in building maintenance logs."},{codes:["CASE_004","CASE_007"],title:"The automated reply",detail:"A scheduled mailbox rule and the weekly catalogue job use the same retired staff account."},{codes:["CASE_006","CASE_008"],title:"The silent playback",detail:"The platform speaker test and the studio's delayed playback queue are both triggered by scheduled maintenance checks."}].map(link=>{const unlocked=link.codes.every(code=>solvedCases.includes(code));return <div key={link.title} className="category-list" style={{padding:"12px 14px",border:"1px solid #302545",borderRadius:12,marginBottom:8,opacity:unlocked?1:.65}}><div style={{display:"flex",justifyContent:"space-between",gap:12,alignItems:"center"}}><b>{link.title}</b><span className="case-status">{unlocked?"CONNECTION VERIFIED":"LOCKED"}</span></div><small className="muted">{unlocked?link.detail:link.codes.join(" + ")+" — solve both files to reveal this connection."}</small></div>})}</div></div>{solvedCases.length===8 && <div className="panel" style={{marginTop:22,border:"1px solid #8b5cf6"}}><div className="eyebrow">FINAL DOSSIER // ZERO HOUR</div><h3>The archive was never eight separate incidents.</h3><p className="muted">All eight files are verified. The five cross-case links point to one shared explanation. Identify the system behind the pattern.</p><div className="category-list">{["A scheduled integrity system testing old infrastructure","Eight unrelated people creating hoaxes","A live broadcast from an unknown location"].map(option=><button key={option} onClick={()=>{setNetworkAnswer(option);if(option==="A scheduled integrity system testing old infrastructure")setFinalDossierSolved(true);}}><span><b>{option}</b></span>{networkAnswer===option?<span>✓</span>:<ChevronRight/>}</button>)}</div>{(networkAnswer || finalDossierSolved) && <p className="muted">{finalDossierSolved?"FINAL DOSSIER SOLVED. The signals, records and automated messages were all traces of one legacy integrity system.": "That theory does not explain every connection. Compare the shared schedules and automated records, then try again."}</p>}</div>}<div className="panel" style={{marginTop:22}}><div className="panel-head"><div><div className="eyebrow">INVESTIGATION DESK</div><h3>{activeCase === null ? "Select an open case above" : cases[activeCase].title}</h3></div><span className="muted">{activeCase === null ? "AWAITING FILE" : `EVIDENCE ${Math.min(clueStep,3)}/3`}</span></div>{activeCase === null ? <p>Open one of the available files to begin an investigation. Each case has evidence and a final deduction.</p> : <><p>{activeCase === 0 ? "A receiver records a three-note signal at exactly 21:17 every night. The transmitter location is unknown." : activeCase === 1 ? "An old building directory lists a fifth floor, but every current plan shows only four." : activeCase === 2 ? "Three unrelated files contain the same timestamp: 03:17, despite being created years apart." : activeCase === 3 ? "A mailbox receives replies to messages that were never sent." : activeCase === 4 ? "A photograph taken at noon shows a long shadow pointing east, although the sun position in the metadata suggests otherwise." : activeCase === 5 ? "A recording captures a train arrival announcement on a platform officially closed since 2012." : activeCase === 6 ? "A library ledger shows one missing volume checked out every Friday under a staff code retired ten years earlier." : "A video appears on the station feed at 02:40, showing an empty studio with its recording light on."}</p>{clueStep >= 1 && <div className="notice">EVIDENCE 01: {activeCase === 0 ? "The signal is strongest beside the old underground station." : activeCase === 1 ? "The elevator panel has a button-shaped blank space above level four." : activeCase === 2 ? "All three files were edited on the same weekday: Tuesday." : activeCase === 3 ? "The replies all arrive exactly nine minutes after midnight." : activeCase === 4 ? "A second photo from the same camera shows the shadow pointing normally; both images were taken indoors beside a rotating display lamp." : activeCase === 5 ? "The audio file contains the same three-note chime heard in archived station maintenance tests." : activeCase === 6 ? "The checkout entries were printed on the same terminal used to generate weekly catalogue backups." : "The clip metadata shows the broadcast was queued by a scheduler, not uploaded by a person."}</div>}{clueStep >= 2 && <div className="notice">EVIDENCE 02: {activeCase === 0 ? "The station clock stopped at 21:17 years ago." : activeCase === 1 ? "A maintenance note says the fifth-floor indicator was removed, not the floor." : activeCase === 2 ? "The device clock in each file was set to the same time zone." : activeCase === 3 ? "The message headers show the replies were generated by a scheduled rule." : activeCase === 4 ? "The camera log shows the display lamp was moved between exposures, changing the shadow angle." : activeCase === 5 ? "A maintenance log confirms technicians test the announcement speakers after the last train." : activeCase === 6 ? "The retired staff code belongs to a scheduled archive-integrity job that checks missing catalogue records every Friday." : "The queue was created 18 minutes before the clip appeared, but its source field is blank."}</div>}{clueStep >= 3 && <div className="notice">EVIDENCE 03: {activeCase === 0 ? "A maintenance log identifies an automated test beacon under the station." : activeCase === 1 ? "The building was built with a sealed service level between floors four and the roof." : activeCase === 2 ? "The files came from one archived computer that was restored from a Tuesday backup." : activeCase === 3 ? "An old filter rule automatically sends a stored reply to a hidden mailing list." : activeCase === 4 ? "The two photographs were taken seconds apart while a movable lamp was repositioned; the shadow was not altered digitally." : activeCase === 5 ? "The announcement was a scheduled speaker test, not a passenger train." : activeCase === 6 ? "The weekly archive-integrity job generated a placeholder checkout record while checking the missing-volume entry." : "A system log identifies a delayed playback test that publishes a stored camera check when the studio feed is idle."}</div>}<div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:14}}><button className="secondary-btn" onClick={()=>setClueStep(v=>Math.min(3,v+1))} disabled={clueStep>=3}>Reveal next evidence</button><button className="text-btn" onClick={()=>{setActiveCase(null);setClueStep(0);}}>Close file</button></div>{clueStep===3 && <div style={{marginTop:18}}><b>Final deduction: what explains the mystery?</b><div className="category-list">{(activeCase===0?["A hidden automated test beacon","A nearby radio host","A passing aircraft"]:activeCase===1?["A secret public floor","A sealed service level","A numbering mistake"]:activeCase===2?["A shared archived computer","A time-travelling editor","A coincidence"]:activeCase===3?["An automatic reply rule","A hacked mailbox","A broken calendar"]:activeCase===4?["A movable display lamp","A forged photograph","A solar eclipse"]:activeCase===5?["A scheduled speaker test","A secret passenger train","A live radio broadcast"]:activeCase===6?["A weekly archive-integrity job","A hidden borrower","A printing error"]:["A delayed playback test","A live presenter","A hacked camera"]).map(option=><button key={option} onClick={()=>{setCaseAnswer(option); const correct=activeCase===0?"A hidden automated test beacon":activeCase===1?"A sealed service level":activeCase===2?"A shared archived computer":activeCase===3?"An automatic reply rule":activeCase===4?"A movable display lamp":activeCase===5?"A scheduled speaker test":activeCase===6?"A weekly archive-integrity job":"A delayed playback test"; if (option===correct) setSolvedCases(current=>current.includes(cases[activeCase!].code)?current:[...current,cases[activeCase!].code]);}}><span><b>{option}</b></span>{caseAnswer===option?<span>✓</span>:<ChevronRight/>}</button>)}</div>{caseAnswer && <p className="muted">{caseAnswer===(activeCase===0?"A hidden automated test beacon":activeCase===1?"A sealed service level":activeCase===2?"A shared archived computer":activeCase===3?"An automatic reply rule":activeCase===4?"A movable display lamp":activeCase===5?"A scheduled speaker test":activeCase===6?"A weekly archive-integrity job":"A delayed playback test")?"Correct deduction. Case solved! Check the cross-case intelligence panel for new connections.":"Not quite. Re-read the evidence and try again."}</p>}</div>}</>}</div><div className="coming-panel"><Sparkles size={18}/><div><b>The archive is expanding.</b><p>More interconnected cases, evidence files and multi-stage secrets are being prepared.</p></div></div></>}

          {section === "games" && <><div className="page-intro"><div className="eyebrow">PLAY // COMPETE // UNLOCK</div><h1>Game <em>vault.</em></h1><p>A growing collection of proper games. Your scores and progress will be saved to your account once accounts are connected.</p></div><div className="game-grid">{games.map(g => <button key={g.name} className="game-card" onClick={() => g.name === "Memory Grid" ? startMemory() : g.name === "Signal Lost" ? startSignal() : g.name === "Neon Drift" ? startDrift() : g.name === "Cipher Sprint" ? startCipher() : g.name === "Gridlock" ? startMaze() : g.name === "Logic Pulse" ? startPulse() : g.name === "Word Reactor" ? startScramble() : g.name === "Grid Duel" ? startDuel() : g.name === "Connect Four" ? startFour() : g.name === "Pixel Logic" ? startPixel() : g.name === "Slide Shift" ? startSlide() : comingSoon(g.name + " playable build")}><div className={`game-art ${g.tone}`}><span>{g.symbol}</span><div className="game-art-grid"/></div><div className="game-card-body"><div className="eyebrow">{g.genre}</div><h3>{g.name}</h3><p>{g.description}</p><div className="game-launch">OPEN GAME <ArrowUpRight size={15}/></div></div></button>)}</div><div className="panel" style={{marginTop:24}}><div className="panel-head"><div><div className="eyebrow">PLAYABLE LOGIC PUZZLE</div><h3>Pixel Logic</h3></div><span className="muted">SOLVED {pixelSolvedLevels.length}/3 · PATTERN {pixelLevel+1}/3</span></div><p><b>{pixelPuzzle.name}</b> — {pixelMessage}</p><div style={{display:"grid",gridTemplateColumns:"repeat(5,minmax(0,48px))",gap:5,justifyContent:"center",margin:"18px auto"}}>{pixelCells.map((filled,index)=><button key={index} onClick={()=>togglePixel(index)} aria-label={`Row ${Math.floor(index/5)+1}, column ${index%5+1}`} style={{aspectRatio:"1",borderRadius:6,border:"1px solid #51446f",background:filled?"#ff5caa":"#100d19",boxShadow:filled?"0 0 10px #ff5caa":"none",cursor:"pointer"}} disabled={pixelSolved}/>)}</div><div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:14,maxWidth:400,margin:"0 auto 14px"}}><div><b className="eyebrow">ROWS</b>{pixelPuzzle.rows.map((clue,i)=><div key={i} className="muted small" style={{padding:3}}>R{i+1}: {clue}</div>)}</div><div><b className="eyebrow">COLUMNS</b>{pixelPuzzle.cols.map((clue,i)=><div key={i} className="muted small" style={{padding:3}}>C{i+1}: {clue}</div>)}</div></div><div style={{display:"flex",justifyContent:"center",gap:10,flexWrap:"wrap"}}><button className="primary-btn" onClick={checkPixel} disabled={pixelSolved}>Check pattern</button><button className="secondary-btn" onClick={()=>startPixel()}>Reset puzzle</button><button className="secondary-btn" onClick={()=>startPixel(true)} disabled={!pixelSolved || pixelSolvedLevels.length===3}>Next pattern</button></div><p className="muted small" style={{textAlign:"center"}}>Each clue shows the lengths of consecutive filled squares in that row or column, in order. Tap a square to fill or clear it.</p></div><div className="panel" style={{marginTop:24}}><div className="panel-head"><div><div className="eyebrow">PLAYABLE TWO-PLAYER STRATEGY</div><h3>Connect Four</h3></div><span className="muted">RED {fourWins.R} · YELLOW {fourWins.Y}</span></div><p>{fourResult}</p><div style={{display:"grid",gridTemplateColumns:"repeat(7,minmax(0,1fr))",gap:6,maxWidth:490,margin:"18px auto",padding:9,borderRadius:14,background:"#171326",border:"1px solid #51446f"}}>{Array.from({length:7},(_,column)=><button key={`drop-${column}`} onClick={()=>dropFour(column)} aria-label={`Drop disc in column ${column+1}`} disabled={fourResult.includes("wins")||fourResult.startsWith("Draw")||!Array.from({length:6},(_,row)=>fourBoard[row*7+column]).some(cell=>!cell)} style={{height:30,borderRadius:8,border:"1px solid #51446f",background:"#241b38",color:"#64e7ef",fontWeight:800,cursor:"pointer"}}>↓</button>)}{fourBoard.map((cell,index)=><div key={index} aria-label={cell==="R"?"Red disc":cell==="Y"?"Yellow disc":"Empty slot"} style={{aspectRatio:"1",borderRadius:"50%",border:"1px solid #51446f",background:cell==="R"?"#ff5caa":cell==="Y"?"#64e7ef":"#090711",boxShadow:cell==="R"?"0 0 12px #ff5caa":cell==="Y"?"0 0 12px #64e7ef":"inset 0 2px 6px #000"}} />)}</div><div style={{display:"flex",justifyContent:"center",gap:10,flexWrap:"wrap"}}><button className="primary-btn" onClick={startFour}>New match</button><span className="muted small">Local two-player · {fourTurn==="R"?"Red":"Yellow"} to move</span></div><p className="muted small" style={{textAlign:"center"}}>Choose any column. Discs fall to the lowest empty space. Connect four horizontally, vertically or diagonally.</p></div><div className="panel" style={{marginTop:24}}><div className="panel-head"><div><div className="eyebrow">PLAYABLE STRATEGY GAME</div><h3>Grid Duel</h3></div><span className="muted">WINS {duelWins}</span></div><p>{duelResult || "Start a match. You are X; the archive AI is O."}</p><div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,76px))",gap:8,justifyContent:"center",margin:"18px auto"}}>{duelBoard.map((cell,index)=><button key={index} onClick={()=>playDuel(index)} aria-label={`Square ${index+1}`} style={{height:76,borderRadius:12,border:"1px solid #51446f",background:"#171326",color:cell==="X"?"#ff6bd6":"#64e7ef",fontSize:30,fontWeight:800}}>{cell || "·"}</button>)}</div><div style={{display:"flex",justifyContent:"center"}}><button className="secondary-btn" onClick={startDuel}>New match</button></div></div><div className="panel" style={{marginTop:24}}><div className="panel-head"><div><div className="eyebrow">PLAYABLE WORD CHALLENGE</div><h3>Word Reactor</h3></div><span className="muted">STREAK {scrambleScore} · BEST {bestScrambleScore}</span></div><p>{scrambleMessage}</p><div style={{textAlign:"center",fontSize:30,fontWeight:800,letterSpacing:7,padding:18,color:"#64e7ef"}}>{scrambleActive ? scrambleLetters : "— — — — — —"}</div><div style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap"}}><input aria-label="Unscrambled word" value={scrambleGuess} onChange={e=>setScrambleGuess(e.target.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,8))} placeholder="TYPE THE WORD" style={{width:190,padding:12,borderRadius:10,background:"#171326",border:"1px solid #51446f",color:"white"}}/><button className="primary-btn" onClick={submitScramble} disabled={!scrambleActive || !scrambleGuess.trim()}>Submit</button><button className="secondary-btn" onClick={startScramble}>{scrambleActive?"Restart":"Start game"}</button></div><p className="muted small" style={{textAlign:"center"}}>Solve each scrambled word to keep your streak alive. No timer — accuracy first.</p></div>
<div className="panel" style={{marginTop:24}}><div className="panel-head"><div><div className="eyebrow">PLAYABLE NUMBER PUZZLE</div><h3>Logic Pulse</h3></div><span className="muted">SCORE {pulseScore} · BEST {bestPulseScore}</span></div><p>{pulseMessage}</p><div style={{display:"flex",justifyContent:"center",gap:10,alignItems:"center",flexWrap:"wrap",margin:"20px 0"}}>{pulseSequence.map((n,i)=><span key={i} style={{padding:"13px 16px",borderRadius:10,background:"#171326",border:"1px solid #51446f",fontSize:20,fontWeight:700}}>{n}</span>)}<span style={{padding:"13px 16px",borderRadius:10,border:"1px dashed #64e7ef",color:"#64e7ef",fontSize:20}}>?</span></div><div style={{display:"flex",justifyContent:"center",gap:9,flexWrap:"wrap"}}>{pulseOptions.map(n=><button key={n} className="secondary-btn" onClick={()=>answerPulse(n)} disabled={!pulseActive}>{n}</button>)}<button className="primary-btn" onClick={() => startPulse()}>{pulseActive?"New puzzle":"Start puzzle"}</button></div><p className="muted small" style={{textAlign:"center"}}>Find the constant step between each number. Correct answers start a new round.</p></div>
<div className="panel" style={{marginTop:24}}><div className="panel-head"><div><div className="eyebrow">PLAYABLE ARCADE</div><h3>Neon Drift</h3></div><span className="muted">SECTOR {driftScore}</span></div><p>{driftMessage}</p><div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,maxWidth:420,margin:"18px auto"}}>{[0,1,2].map(lane=><div key={lane} style={{height:126,borderRadius:12,background:"#171326",border:"1px solid #51446f",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,color:"white",boxShadow:driftLane===lane?"inset 0 0 22px #a855f7":"none"}}>{driftObstacle===lane?"◆":driftLane===lane?"▲":"·"}</div>)}</div><div style={{display:"flex",justifyContent:"center",gap:10,flexWrap:"wrap"}}><button className="secondary-btn" onClick={()=>moveDrift(-1)} disabled={!driftActive || driftLane===0}>← Left</button><button className="primary-btn" onClick={startDrift}>{driftActive?"Restart run":"Start run"}</button><button className="secondary-btn" onClick={()=>moveDrift(1)} disabled={!driftActive || driftLane===2}>Right →</button></div><p className="muted small" style={{textAlign:"center"}}>Choose a lane that does not contain the incoming block.</p></div><div className="panel" style={{marginTop:24}}><div className="panel-head"><div><div className="eyebrow">PLAYABLE LOGIC MAZE</div><h3>Gridlock</h3></div><span className="muted">{mazeMoves} MOVES</span></div><p>{mazeMessage}</p><div style={{display:"grid",gridTemplateColumns:"repeat(4,minmax(48px,72px))",gap:8,justifyContent:"center",margin:"18px auto"}}>{Array.from({length:16},(_,i)=><div key={i} style={{height:58,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",background:mazePosition===i?"#a855f7":[2,4,9,10,13].includes(i)?"#090711":"#171326",border:"1px solid #51446f",color:"white",fontSize:19,boxShadow:mazePosition===i?"0 0 18px #a855f7":"none"}}>{mazePosition===i?"●":[2,4,9,10,13].includes(i)?"■":i===15?"EXIT":""}</div>)}</div><div style={{display:"grid",gridTemplateColumns:"repeat(3,54px)",gap:7,justifyContent:"center"}}><span/><button className="secondary-btn" onClick={()=>moveMaze(0)} disabled={!mazeActive}>↑</button><span/><button className="secondary-btn" onClick={()=>moveMaze(2)} disabled={!mazeActive}>←</button><button className="secondary-btn" onClick={()=>moveMaze(1)} disabled={!mazeActive}>↓</button><button className="secondary-btn" onClick={()=>moveMaze(3)} disabled={!mazeActive}>→</button></div><div style={{display:"flex",justifyContent:"center",marginTop:14}}><button className="primary-btn" onClick={startMaze}>{mazeActive?"Restart maze":"Start maze"}</button></div><p className="muted small" style={{textAlign:"center"}}>Move with the arrow buttons. Black cells are blocked. Reach EXIT.</p></div><div className="panel" style={{marginTop:24}}><div className="panel-head"><div><div className="eyebrow">PLAYABLE WORD GAME</div><h3>Cipher Sprint</h3></div><span className="muted">{cipherGuesses.length}/6 ATTEMPTS</span></div><p>{cipherMessage}</p><div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center",margin:"16px 0"}}><input aria-label="Five letter cipher guess" value={cipherGuess} onChange={e=>setCipherGuess(e.target.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,5))} maxLength={5} placeholder="ABCDE" style={{width:145,padding:12,borderRadius:10,background:"#171326",border:"1px solid #51446f",color:"white",fontSize:20,letterSpacing:4}}/><button className="primary-btn" onClick={submitCipher} disabled={!cipherActive || cipherGuess.length!==5}>Submit guess</button><button className="secondary-btn" onClick={startCipher}>New cipher</button></div><div className="category-list">{cipherGuesses.map((guess,i)=><div key={`${guess}-${i}`} style={{padding:"9px 12px",display:"flex",justifyContent:"space-between"}}><b>TRY {i+1}</b><span style={{letterSpacing:4}}>{guess}</span><span>{guess===cipherWord?"CRACKED":`${[...guess].filter((letter,j)=>letter===cipherWord[j]).length} exact · ${[...guess].filter(letter=>cipherWord.includes(letter)).length} present`}</span></div>)}</div><p className="muted small">Letters may repeat. Feedback counts exact-position matches and letters appearing anywhere in the code.</p></div><div className="panel" style={{marginTop:24}}><div className="panel-head"><div><div className="eyebrow">PLAYABLE PUZZLE</div><h3>Signal Lost — Codebreaker</h3></div><span className="muted">{signalTries.length}/6 ATTEMPTS</span></div><p>{signalMessage}</p><div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center",margin:"16px 0"}}><input aria-label="Three digit signal guess" inputMode="numeric" maxLength={3} value={signalGuess} onChange={e=>setSignalGuess(e.target.value.replace(/\\D/g,"").slice(0,3))} placeholder="000" style={{width:110,padding:12,borderRadius:10,background:"#171326",border:"1px solid #51446f",color:"white",fontSize:20,letterSpacing:4}}/><button className="primary-btn" onClick={submitSignal} disabled={signalGuess.length!==3 || signalTries.length>=6 || signalSolved}>Decode signal</button><button className="secondary-btn" onClick={startSignal}>New signal</button></div><div className="category-list">{signalTries.map((guess,i)=><div key={`${guess}-${i}`} style={{padding:"9px 12px",display:"flex",justifyContent:"space-between"}}><b>ATTEMPT {i+1}</b><span>{guess}</span><span>{guess===signalCode?"DECODED":`${[...guess].filter((d,j)=>d===signalCode[j]).length} exact · ${[...guess].filter(d=>signalCode.includes(d)).length} present`}</span></div>)}</div></div><div className="panel" style={{marginTop:24}}><div className="panel-head"><div><div className="eyebrow">PLAYABLE MINI-GAME</div><h3>Memory Grid</h3></div><span className="muted">ROUND {memoryRound}</span></div><p>{memoryMessage}</p><div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(64px,92px))",gap:10,justifyContent:"center",padding:18}}>{Array.from({length:9},(_,i)=><button key={i} aria-label={`Grid square ${i+1}`} onClick={()=>tapMemory(i)} style={{height:76,borderRadius:12,border:"1px solid #51446f",background:memoryLit.includes(i)?"#e879f9":"#171326",boxShadow:memoryLit.includes(i)?"0 0 22px #d946ef":"none",color:"white",fontSize:20,cursor:"pointer"}}>{memoryLit.includes(i)?"✦":""}</button>)}</div><div style={{display:"flex",justifyContent:"center",gap:12,alignItems:"center"}}><button className="primary-btn" onClick={startMemory}> {memoryPlaying?"Restart":"Start game"} <ArrowUpRight size={15}/></button><span className="muted small">{memoryInput.length}/{memorySequence.length} matched</span></div></div><div className="panel" style={{marginTop:24}}><div className="panel-head"><div><div className="eyebrow">PLAYABLE SLIDING PUZZLE</div><h3>Slide Shift</h3></div><span className="muted">{slideMoves} MOVES · {slideWins} SOLVED</span></div><p>{slideMessage}</p><div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(64px,92px))",gap:8,justifyContent:"center",margin:"18px auto"}}>{slideBoard.map((value,index)=><button key={index} onClick={()=>moveSlide(index)} disabled={value===0||slideSolved} aria-label={value===0?"Empty space":"Move tile "+value} style={{height:76,borderRadius:12,border:"1px solid #51446f",background:value===0?"#090711":"#171326",color:"#64e7ef",fontSize:25,fontWeight:800,boxShadow:value===0?"inset 0 0 12px #000":"0 0 12px #64e7ef22"}}>{value===0?"":value}</button>)}</div><div style={{display:"flex",justifyContent:"center",gap:10}}><button className="primary-btn" onClick={startSlide}>{slideSolved?"Play again":"Shuffle puzzle"}</button></div><p className="muted small" style={{textAlign:"center"}}>Tap a tile directly beside the empty square to slide it. Every shuffle is made from legal moves, so it is always solvable.</p></div><div className="coming-panel"><Gamepad2 size={18}/><div><b>This is the start, not the whole library.</b><p>Games will be added as complete playable experiences, not fake launch buttons.</p></div></div></>}

          {section === "community" && <><div className="page-intro"><div className="eyebrow">THE PEOPLE BEHIND THE SCREENS</div><h1>Community <em>hub.</em></h1><p>Meet other investigators, share discoveries and build your own corner of the network.</p></div><div className="community-grid"><div className="panel community-panel"><div className="community-icon"><Users/></div><h3>Find your people</h3><p>Friend requests, friend lists and profiles will live here.</p><button className="secondary-btn" onClick={() => comingSoon("Friends and friend requests")}>Friends <ChevronRight size={15}/></button></div><div className="panel community-panel"><div className="community-icon cyan"><MessageCircle/></div><h3>Public lounge</h3><p>A moderated public chat with reporting, blocking and safety controls.</p><button className="secondary-btn" onClick={() => comingSoon("Public chat")}>Open lounge <ChevronRight size={15}/></button></div></div><div className="safety-note"><ShieldCheck size={18}/><span>Community features will include moderation, reporting and blocking before public launch.</span></div></>}

          {section === "messages" && <><div className="page-intro"><div className="eyebrow">PRIVATE CHANNELS</div><h1>Your <em>messages.</em></h1><p>Private conversations with accepted friends. Only you and the people in a conversation will be able to read it.</p></div><div className="empty-state"><div className="empty-icon"><MessageCircle size={25}/></div><h3>No conversations yet</h3><p>Messaging unlocks when accounts and friend connections are ready.</p><button className="primary-btn" onClick={() => go("community")}>Go to community <ArrowUpRight size={16}/></button></div></>}

          {section === "profile" && <><div className="page-intro"><div className="eyebrow">YOUR IDENTITY // OPERATOR PROFILE</div><h1>Your <em>profile.</em></h1><p>Make this corner of CHAOS.EXE yours.</p></div><div className="profile-layout"><div className="panel profile-card"><div className="profile-cover"><div className="profile-avatar" style={avatarUrl ? { backgroundImage: `url(${avatarUrl})`, backgroundSize: "cover", backgroundPosition: "center", color: "transparent" } : undefined}>{profileName.slice(0,1).toUpperCase()}</div></div><div className="profile-details">{editing ? <><label>Display name<input value={profileName} onChange={e => setProfileName(e.target.value)} maxLength={24}/></label><label>Bio<textarea value={bio} onChange={e => setBio(e.target.value)} maxLength={120}/></label><label>Profile picture<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={e => { const file=e.target.files?.[0]; if (!file) return; if (file.size > 1500000) { setNotice("Choose an image smaller than 1.5 MB."); return; } const reader=new FileReader(); reader.onload=()=>setAvatarUrl(String(reader.result)); reader.readAsDataURL(file); }}/></label><button className="primary-btn" onClick={saveProfile}>Save preview <Plus size={15}/></button></> : <><div className="profile-name-row"><h2>{profileName}</h2><button className="text-btn" onClick={() => setEditing(true)}><Settings size={15}/> Edit</button></div><p>{bio}</p><div className="profile-meta"><span><span className="online-dot"/> GUEST OPERATOR</span><span>MEMBER SINCE: —</span></div></>}</div></div><div className="panel profile-stats"><div className="eyebrow">OPERATOR RANK</div><div className="rank-summary"><div><b>{operatorRank}</b><span>{operatorXp.toLocaleString()} XP</span></div><div className="rank-track"><i style={{width: rankProgress + "%"}}/></div><small>{operatorRank === "ELITE" ? "Maximum current rank reached" : (nextRankXp - operatorXp).toLocaleString() + " XP to next rank"}</small></div><div className="eyebrow">YOUR PROGRESS</div><div className="stat-line"><span><Trophy size={16}/> Achievements</span><b>{unlockedAchievements.length}/{achievements.length}</b></div><div className="achievement-list">{achievements.map(item => <div className={item.unlocked ? "achievement unlocked" : "achievement"} key={item.title}><span>{item.unlocked ? "✦" : "◇"}</span><div><b>{item.title}</b><small>{item.detail}</small></div><strong>{item.unlocked ? "UNLOCKED" : "LOCKED"}</strong></div>)}</div><div className="stat-line"><span><Gamepad2 size={16}/> Games started</span><b>{gamesPlayed}</b></div><div className="stat-line"><span><FolderLock size={16}/> Cases solved</span><b>{solvedCases.length}</b></div><div className="stat-line"><span><Sparkles size={16}/> Best Memory round</span><b>{bestMemoryRound}</b></div><div className="stat-line"><span><Activity size={16}/> Best Drift score</span><b>{bestDriftScore}</b></div><div className="stat-line"><span><Sparkles size={16}/> Best Logic Pulse</span><b>{bestPulseScore}</b></div><div className="stat-line"><span><Gamepad2 size={16}/> Pixel Logic wins</span><b>{pixelWins}</b></div><div className="stat-line"><span><Gamepad2 size={16}/> Slide Shift wins</span><b>{slideWins}</b></div><div className="stat-line"><span><Trophy size={16}/> Connect Four wins</span><b>{fourWins.R + fourWins.Y}</b></div><p className="muted small">Progress saves on this device. Online account sync is not connected yet.</p></div></div></>}
          <footer className="footer"><span>CHAOS.EXE <b>—</b> A WORLD WITHIN THE WORLD.</span><span>BUILT FOR THE CURIOUS <Sparkles size={12}/></span></footer>
        </div>
      </section>
    </main>
  );
}