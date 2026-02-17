
export type GameStatus = 'setup' | 'revealing' | 'discussion' | 'finished';
export type LanguageCode = 'en' | 'fa' | 'ru' | 'hi' | 'ur' | 'de' | 'ar';

export interface Category {
  id: string;
  name: string;
  description: string;
  words: string[];
  hints: Record<string, string>;
  isCustom?: boolean;
  iconName?: string;
  // Used to flag categories that are mirrored from English and should be hidden in specific languages
  isMirrored?: boolean;
}

export interface Player {
  id: string;
  name: string;
  index: number;
  role: 'normal' | 'impostor';
  hasViewed: boolean;
}

export interface PlayerStats {
  name: string;
  gamesPlayed: number;
  impostorWins: number;
  caughtAsImpostor: number;
  impostorCount: number;
  agentWins: number;
}

export interface GameState {
  id: string;
  status: GameStatus;
  category: Category | null;
  secretWord: string;
  impostorCount: number;
  playerCount: number;
  players: Player[];
  currentPlayerIndex: number;
  startingPlayerName: string;
  timerLength: number;
  revealPhase: 'waiting' | 'showing' | 'passing';
  useHints: boolean;
  createdAt: number;
}

export interface Settings {
  darkMode: boolean;
  soundEffects: boolean;
  animationIntensity: 'normal' | 'reduced';
  defaultImpostorCount: number;
  defaultTimer: number;
  language?: LanguageCode;
}

export interface User {
  userId: string;
  name: string;
  email: string;
  savedPlayers: string[];
  globalNames: string[];
  stats: Record<string, PlayerStats>;
  language?: LanguageCode;
}
