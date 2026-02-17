
export type GameStatus = 'setup' | 'revealing' | 'discussion' | 'finished';

export interface Category {
  id: string;
  name: string;
  description: string;
  words: string[];
  hints: Record<string, string>;
  isCustom?: boolean;
  iconName?: string;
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
  createdAt: number;
}

export interface Settings {
  darkMode: boolean;
  soundEffects: boolean;
  animationIntensity: 'normal' | 'reduced';
  defaultImpostorCount: number;
  defaultTimer: number;
}

export interface User {
  userId: string;
  name: string;
  email: string;
  savedPlayers: string[];
  globalNames: string[]; // Persistence for common player names
  stats: Record<string, PlayerStats>;
}
