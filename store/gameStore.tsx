
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { GameState, Player, Category, Settings, User, PlayerStats } from '../types';
import { INITIAL_CATEGORIES } from '../constants';

interface GameContextType {
  gameState: GameState | null;
  settings: Settings;
  allCategories: Category[];
  user: User | null;
  isAuthenticated: boolean;
  authLoading: boolean;
  createGame: (playerNames: string[], categoryId: string, impostorCount: number, timerLength: number) => void;
  revealRole: () => void;
  nextPlayer: () => void;
  startDiscussion: () => void;
  endGame: () => void;
  resetGame: () => void;
  updateSettings: (newSettings: Partial<Settings>) => void;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  savePlayerName: (name: string) => void;
  deleteSavedPlayer: (name: string) => void;
  recordStats: (winnerRole: 'impostor' | 'normal') => void;
  addWordToCategory: (categoryId: string, word: string, hint: string) => void;
  addGlobalName: (name: string) => void;
  removeGlobalName: (name: string) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const STORAGE_KEY = 'impostor_master_state_v6';
const SETTINGS_KEY = 'impostor_master_settings_v6';
const USER_KEY = 'impostor_master_user_v6';
const LOCAL_REGISTRY_KEY = 'impostor_master_registry_v3';
const CUSTOM_WORDS_KEY = 'impostor_master_custom_words_v3';

const DEFAULT_SETTINGS: Settings = {
  darkMode: false,
  soundEffects: true,
  animationIntensity: 'normal',
  defaultImpostorCount: 1,
  defaultTimer: 120,
};

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [customWords, setCustomWords] = useState<Record<string, { words: string[], hints: Record<string, string> }>>({});

  useEffect(() => {
    const savedState = localStorage.getItem(STORAGE_KEY);
    const savedSettings = localStorage.getItem(SETTINGS_KEY);
    const savedUser = localStorage.getItem(USER_KEY);
    const savedCustomWords = localStorage.getItem(CUSTOM_WORDS_KEY);

    if (savedState) setGameState(JSON.parse(savedState));
    if (savedSettings) setSettings(JSON.parse(savedSettings));
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedCustomWords) setCustomWords(JSON.parse(savedCustomWords));

    setAuthLoading(false);
  }, []);

  useEffect(() => {
    if (gameState) localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    else localStorage.removeItem(STORAGE_KEY);

    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));

    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);

    localStorage.setItem(CUSTOM_WORDS_KEY, JSON.stringify(customWords));
  }, [gameState, settings, user, customWords]);

  const allCategories = INITIAL_CATEGORIES.map(cat => {
    const custom = customWords[cat.id];
    if (!custom) return cat;
    return {
      ...cat,
      words: [...cat.words, ...custom.words],
      hints: { ...cat.hints, ...custom.hints }
    };
  });

  const addGlobalName = (name: string) => {
    if (!user || user.globalNames.includes(name)) return;
    setUser({ ...user, globalNames: [...user.globalNames, name] });
  };

  const removeGlobalName = (name: string) => {
    if (!user) return;
    setUser({ ...user, globalNames: user.globalNames.filter(n => n !== name) });
  };

  const addWordToCategory = (categoryId: string, word: string, hint: string) => {
    setCustomWords(prev => {
      const existing = prev[categoryId] || { words: [], hints: {} };
      if (existing.words.includes(word)) return prev;
      return {
        ...prev,
        [categoryId]: {
          words: [...existing.words, word],
          hints: { ...existing.hints, [word]: hint }
        }
      };
    });
  };

  const signup = async (name: string, email: string, password: string) => {
    try {
      const userId = Date.now().toString();
      const newUser = { userId, name, email, password, savedPlayers: [], globalNames: [], stats: {} };
      const registry = JSON.parse(localStorage.getItem(LOCAL_REGISTRY_KEY) || '[]');
      if (registry.find((u: any) => u.email === email)) return { success: false, message: "Operative already registered." };
      registry.push(newUser);
      localStorage.setItem(LOCAL_REGISTRY_KEY, JSON.stringify(registry));
      setUser({ userId, name, email, savedPlayers: [], globalNames: [], stats: {} });
      return { success: true };
    } catch (e) {
      return { success: false, message: "Network interference during signup." };
    }
  };

  const login = async (email: string, password: string) => {
    const registry = JSON.parse(localStorage.getItem(LOCAL_REGISTRY_KEY) || '[]');
    const localUser = registry.find((u: any) => u.email === email && u.password === password);
    if (localUser) {
      setUser({
        userId: localUser.userId,
        name: localUser.name,
        email: localUser.email,
        savedPlayers: localUser.savedPlayers || [],
        globalNames: localUser.globalNames || [],
        stats: localUser.stats || {}
      });
      return { success: true };
    }
    return { success: false, message: "Clearance denied. Invalid credentials." };
  };

  const logout = useCallback(() => {
    setUser(null);
    setGameState(null);
  }, []);

  const savePlayerName = (name: string) => {
    if (!user || user.savedPlayers.includes(name)) return;
    setUser({ ...user, savedPlayers: [...user.savedPlayers, name] });
  };

  const deleteSavedPlayer = (name: string) => {
    if (!user) return;
    setUser({ ...user, savedPlayers: user.savedPlayers.filter(p => p !== name) });
  };

  const recordStats = (winnerRole: 'impostor' | 'normal') => {
    if (!user || !gameState) return;
    const newStats = { ...user.stats };
    gameState.players.forEach(p => {
      if (!newStats[p.name]) {
        newStats[p.name] = { name: p.name, gamesPlayed: 0, impostorWins: 0, caughtAsImpostor: 0, impostorCount: 0, agentWins: 0 };
      }
      const pStats = newStats[p.name];
      pStats.gamesPlayed++;
      if (p.role === 'impostor') {
        pStats.impostorCount++;
        if (winnerRole === 'impostor') pStats.impostorWins++;
        else pStats.caughtAsImpostor++;
      } else {
        if (winnerRole === 'normal') pStats.agentWins++;
      }
    });
    setUser({ ...user, stats: newStats });
  };

  const createGame = useCallback((playerNames: string[], categoryId: string, impostorCount: number, timerLength: number) => {
    const category = allCategories.find(c => c.id === categoryId) || allCategories[Math.floor(Math.random() * allCategories.length)];
    const word = category.words[Math.floor(Math.random() * category.words.length)];
    const indices = Array.from({ length: playerNames.length }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    const impostorIndices = new Set(indices.slice(0, impostorCount));
    const players: Player[] = playerNames.map((name, index) => ({
      id: `p-${Date.now()}-${index}`,
      name,
      index,
      role: impostorIndices.has(index) ? 'impostor' : 'normal',
      hasViewed: false,
    }));

    // Randomize starting player from the list of current participants
    const startingPlayerName = playerNames[Math.floor(Math.random() * playerNames.length)];

    setGameState({
      id: `g-${Date.now()}`,
      status: 'revealing',
      category,
      secretWord: word,
      impostorCount,
      playerCount: playerNames.length,
      players,
      currentPlayerIndex: 0,
      startingPlayerName,
      timerLength,
      revealPhase: 'waiting',
      createdAt: Date.now(),
    });
  }, [allCategories]);

  const revealRole = () => {
    setGameState(prev => {
      if (!prev) return null;
      const players = [...prev.players];
      players[prev.currentPlayerIndex].hasViewed = true;
      return { ...prev, revealPhase: 'showing', players };
    });
  };

  const nextPlayer = () => {
    setGameState(prev => {
      if (!prev) return null;
      const nextIndex = prev.currentPlayerIndex + 1;
      if (nextIndex >= prev.playerCount) return { ...prev, status: 'discussion', revealPhase: 'waiting' };
      return { ...prev, currentPlayerIndex: nextIndex, revealPhase: 'passing' };
    });
  };

  const startDiscussion = () => setGameState(prev => prev ? { ...prev, status: 'discussion' } : null);
  const endGame = () => setGameState(prev => prev ? { ...prev, status: 'finished' } : null);
  const resetGame = () => setGameState(null);
  const updateSettings = (newSettings: Partial<Settings>) => setSettings(prev => ({ ...prev, ...newSettings }));

  return (
    <GameContext.Provider value={{
      gameState, settings, allCategories, user, isAuthenticated: !!user, authLoading,
      createGame, revealRole, nextPlayer, startDiscussion, endGame, resetGame, updateSettings,
      login, signup, logout, savePlayerName, deleteSavedPlayer, recordStats, addWordToCategory,
      addGlobalName, removeGlobalName
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within a GameProvider');
  return context;
};
