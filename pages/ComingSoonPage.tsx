
import React from 'react';
import { useGame } from '../store/gameStore';
import { Globe, ArrowLeft, Rocket } from 'lucide-react';
import Logo from '../components/Logo';

interface ComingSoonPageProps {
  onBack: () => void;
}

const ComingSoonPage: React.FC<ComingSoonPageProps> = ({ onBack }) => {
  const { settings } = useGame();

  return (
    <div className={`fixed inset-0 flex flex-col items-center justify-center p-8 z-[100] ${settings.darkMode ? 'bg-slate-900' : 'bg-white'}`}>
      <div className="w-full max-w-md text-center">
        <div className="mb-12 flex justify-center">
          <Logo variant="icon" theme={settings.darkMode ? 'dark' : 'light'} />
        </div>

        <div className="w-24 h-24 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-cyan-400 rounded-[2.5rem] mx-auto flex items-center justify-center mb-8 shadow-xl shadow-indigo-100/20">
          <Globe size={48} className="animate-pulse" />
        </div>

        <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">Online Intel</h2>
        <p className="text-slate-500 dark:text-slate-400 font-medium text-lg leading-relaxed mb-12">
          The global multiplayer version is currently in development. Soon you'll be able to lie to people across the world!
        </p>

        <div className="space-y-4">
          <div className="bg-slate-50 dark:bg-white/5 p-6 rounded-[2rem] border border-slate-100 dark:border-white/5 flex items-center space-x-4 text-left">
            <div className="w-10 h-10 bg-white dark:bg-white/5 rounded-xl flex items-center justify-center text-indigo-600">
              <Rocket size={20} />
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Live Status</p>
              <p className="text-xs font-medium text-slate-400">Phase 1: Local Testing Complete</p>
            </div>
          </div>

          <button
            onClick={onBack}
            className="w-full py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[2rem] font-bold text-lg flex items-center justify-center space-x-3 active:scale-[0.98] transition-all"
          >
            <ArrowLeft size={20} />
            <span>Return to Mission</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComingSoonPage;
