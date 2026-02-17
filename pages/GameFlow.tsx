
import React, { useState, useEffect } from 'react';
import { Eye, Smartphone, AlertCircle, Timer as TimerIcon, Trophy, RefreshCcw, Home, Lock, Fingerprint, MessageSquare } from 'lucide-react';
import { useGame } from '../store/gameStore';

const GameFlow: React.FC = () => {
  const { gameState, revealRole, nextPlayer, endGame, resetGame, settings, recordStats } = useGame();
  const [winnerRole, setWinnerRole] = useState<'impostor' | 'normal' | null>(null);

  if (!gameState) return null;

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];

  const handleEndWithWinner = (role: 'impostor' | 'normal') => {
    setWinnerRole(role);
    recordStats(role);
    endGame();
  };

  if (gameState.status === 'revealing') {
    if (gameState.revealPhase === 'waiting' || gameState.revealPhase === 'passing') {
      return (
        <div className="h-full flex flex-col items-center justify-center space-y-10 animate-in fade-in zoom-in-95 duration-500 px-4 max-w-sm mx-auto">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#6D5BFF] to-[#FF4D6D] rounded-[30px] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="w-32 h-32 bg-white dark:bg-[#2D2D2D] rounded-[24px] shadow-2xl flex items-center justify-center text-[#6D5BFF] relative z-10 animate-bounce duration-[3000ms] border border-white/50 dark:border-white/5">
              <Fingerprint size={64} strokeWidth={1.5} />
            </div>
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-br from-[#6D5BFF] to-[#FF4D6D] rounded-full flex items-center justify-center shadow-lg border-4 border-white dark:border-[#121212] z-20">
              <Lock size={18} className="text-white" />
            </div>
          </div>
          <div className="text-center space-y-3">
            <p className="text-[11px] font-black text-[#6D5BFF] uppercase tracking-[0.4em]">Biometric ID Required</p>
            <h2 className="text-5xl font-black text-[#2D2D2D] dark:text-white tracking-tighter uppercase leading-none">{currentPlayer.name}</h2>
            <p className="text-slate-500 dark:text-slate-400 font-bold text-sm leading-relaxed px-4 pt-2">Take possession. Others must avert their gaze.</p>
          </div>
          <button
            onClick={revealRole}
            className="w-full py-6 bg-gradient-to-r from-[#6D5BFF] to-[#FF4D6D] text-white rounded-[10px] font-black text-xl flex items-center justify-center space-x-3 shadow-xl active:scale-95 transition-all hover:brightness-110 uppercase tracking-[0.1em]"
          >
            <Eye size={24} />
            <span>Decrypt Role</span>
          </button>
        </div>
      );
    }

    if (gameState.revealPhase === 'showing') {
      const isImpostor = currentPlayer.role === 'impostor';
      return (
        <div className={`fixed inset-0 flex flex-col items-center justify-center p-8 z-[200] transition-all duration-1000 ${isImpostor ? 'bg-[#121212]' : 'bg-[#6D5BFF]'}`}>
          <div className="text-center text-white space-y-12 animate-in zoom-in-90 duration-500 max-w-sm w-full">
            {isImpostor ? (
              <>
                <div className="inline-block p-8 bg-[#FF4D6D] rounded-[24px] mb-2 shadow-2xl animate-pulse">
                  <AlertCircle size={80} strokeWidth={2.5} />
                </div>
                <div className="space-y-4">
                  <h2 className="text-5xl font-black tracking-tighter leading-none text-[#FF4D6D] uppercase drop-shadow-lg">Impostor<br/>Detected</h2>
                  <p className="text-white/40 font-black uppercase tracking-[0.3em] text-[10px]">Infiltrate the network undetected</p>
                </div>
                <div className="bg-white/5 backdrop-blur-3xl p-10 rounded-[20px] border border-white/10 shadow-2xl">
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#6D5BFF] mb-5">Subtle Intel</p>
                  <p className="text-4xl font-black italic text-white tracking-tight leading-tight uppercase">
                    "{gameState.category?.hints[gameState.secretWord] || "Deception Is Key"}"
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-6">
                  <p className="text-[11px] font-black uppercase tracking-[0.4em] opacity-40">Agent Directive</p>
                  <h2 className="text-7xl font-black tracking-tighter drop-shadow-2xl uppercase animate-in slide-in-from-bottom-10 duration-700 leading-none">{gameState.secretWord}</h2>
                </div>
                <div className="bg-white/10 backdrop-blur-xl px-10 py-6 rounded-[20px] border border-white/20 inline-block shadow-lg">
                   <p className="text-[11px] font-black uppercase tracking-[0.4em] opacity-50 mb-2">Operation Dossier</p>
                   <p className="font-black text-2xl tracking-tighter uppercase">{gameState.category?.name}</p>
                </div>
              </>
            )}

            <div className="pt-16">
               <button
                onClick={nextPlayer}
                className="w-full py-6 bg-white text-[#2D2D2D] rounded-[10px] font-black text-xl shadow-2xl active:scale-95 transition-all uppercase tracking-[0.2em]"
              >
                Secure & Pass
              </button>
            </div>
          </div>
        </div>
      );
    }
  }

  if (gameState.status === 'discussion') {
    return (
      <DiscussionPhase
        timerLength={gameState.timerLength}
        startingPlayerName={gameState.startingPlayerName}
        onImpostorWin={() => handleEndWithWinner('impostor')}
        onNormalWin={() => handleEndWithWinner('normal')}
      />
    );
  }

  if (gameState.status === 'finished') {
    return (
      <div className="flex flex-col h-full animate-in slide-in-from-bottom-8 duration-700 max-w-sm mx-auto pt-4">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-gradient-to-br from-[#FFD700] to-[#FFA500] text-white rounded-[15px] mx-auto flex items-center justify-center mb-6 shadow-xl animate-bounce">
            <Trophy size={40} />
          </div>
          <h2 className="text-4xl font-black tracking-tighter text-[#2D2D2D] dark:text-white uppercase mb-1">Debriefing</h2>
          <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em]">Network Integrity Report</p>
        </div>

        <div className="space-y-8 flex-1">
          <div className="bg-white dark:bg-[#2D2D2D] p-12 rounded-[10px] shadow-sm border border-slate-100 dark:border-white/5 text-center card-shadow">
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.5em] mb-4">Secret Word</p>
            <h3 className="text-6xl font-black text-[#6D5BFF] tracking-tighter uppercase leading-none">{gameState.secretWord}</h3>
          </div>

          <div className="space-y-4">
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] px-2">Identified Operatives</p>
            {gameState.players.filter(p => p.role === 'impostor').map(p => (
              <div key={p.id} className="bg-white dark:bg-[#2D2D2D] p-6 rounded-[10px] flex items-center justify-between shadow-sm border border-slate-100 dark:border-white/5">
                <span className="font-black text-[#2D2D2D] dark:text-white text-xl uppercase tracking-tight">{p.name}</span>
                <span className="bg-[#FF4D6D] text-white px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest shadow-md">Traitor</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 py-12">
           <button
            onClick={resetGame}
            className="w-full py-6 bg-gradient-to-r from-[#6D5BFF] to-[#FF4D6D] text-white rounded-[10px] font-black text-xl shadow-xl active:scale-95 transition-all uppercase tracking-widest"
          >
            <RefreshCcw size={22} className="mr-2 inline" />
            <span>New Op</span>
          </button>
          <button
            onClick={resetGame}
            className="w-full py-4 text-slate-400 dark:text-slate-500 font-black rounded-[10px] text-[10px] uppercase tracking-[0.3em] active:scale-95 transition-all"
          >
            <Home size={18} className="mr-2 inline" />
            <span>Return to HQ</span>
          </button>
        </div>
      </div>
    );
  }

  return null;
};

const DiscussionPhase: React.FC<{ timerLength: number; startingPlayerName: string; onImpostorWin: () => void; onNormalWin: () => void }> = ({ timerLength, startingPlayerName, onImpostorWin, onNormalWin }) => {
  const [timeLeft, setTimeLeft] = useState(timerLength);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (timerLength <= 0 || isPaused) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [timerLength, isPaused]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-full flex flex-col animate-in fade-in duration-700 max-w-sm mx-auto pt-6">
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8">
        <div className="bg-white/90 dark:bg-[#2D2D2D]/90 backdrop-blur-xl px-6 py-4 rounded-[12px] border border-[#6D5BFF]/30 shadow-xl animate-in slide-in-from-top-4 duration-500 max-w-[90%] mx-auto">
          <div className="flex items-center space-x-3 text-[#6D5BFF]">
            <MessageSquare size={18} className="flex-shrink-0" />
            <span className="text-[11px] font-black uppercase tracking-widest text-left">
              Operative <span className="text-[#FF4D6D] underline underline-offset-4">{startingPlayerName}</span> starts the interrogation
            </span>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#6D5BFF] to-[#FF4D6D] rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity"></div>
          <div className={`w-64 h-64 rounded-full border-[12px] relative z-10 bg-white dark:bg-[#2D2D2D] flex items-center justify-center transition-all duration-700 shadow-2xl ${timeLeft < 15 && timeLeft > 0 ? 'border-[#FF4D6D] text-[#FF4D6D] animate-pulse' : 'border-[#6D5BFF] text-[#6D5BFF]'}`}>
            <div className="flex flex-col items-center">
               <TimerIcon size={32} className="mb-2 opacity-10" />
               <span className="text-7xl font-black tabular-nums tracking-tighter leading-none">{timeLeft > 0 ? formatTime(timeLeft) : "0:00"}</span>
            </div>
          </div>
        </div>
        <div className="px-6">
          <h2 className="text-4xl font-black tracking-tighter text-[#2D2D2D] dark:text-white uppercase mb-4 leading-none">Scanning Comm...</h2>
          <p className="text-slate-500 dark:text-slate-400 font-bold text-sm leading-relaxed px-4">Observe patterns. The breach is active. If the impostor deduces the word, mission fails.</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 pb-12">
        <VoteBtn onClick={onNormalWin} label="Agents Clean" color="bg-[#6D5BFF]" />
        <VoteBtn onClick={onImpostorWin} label="Breach Won" color="bg-[#FF4D6D]" />
        {timerLength > 0 && (
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="col-span-2 py-5 bg-white dark:bg-[#2D2D2D] text-slate-400 font-black rounded-[10px] text-[9px] uppercase tracking-[0.4em] active:scale-95 transition-all shadow-sm border border-slate-100 dark:border-white/5"
          >
            {isPaused ? "Resume Analysis" : "Pause Analysis"}
          </button>
        )}
      </div>
    </div>
  );
};

const VoteBtn: React.FC<{ onClick: () => void, label: string, color: string }> = ({ onClick, label, color }) => (
  <button onClick={onClick} className={`py-6 ${color} text-white rounded-[10px] font-black text-[10px] uppercase tracking-[0.2em] shadow-xl active:scale-95 transition-all hover:brightness-110`}>
    {label}
  </button>
);

export default GameFlow;
