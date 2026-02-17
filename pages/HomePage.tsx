
import React from 'react';
import { Play, BookOpen, Users, Clock, Globe, ArrowRight, ShieldCheck } from 'lucide-react';
import Logo from '../components/Logo';
import { useGame } from '../store/gameStore';

interface HomePageProps {
  onStartNew: () => void;
  onBrowseCategories: () => void;
  onHowToPlay: () => void;
  onComingSoon: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onStartNew, onBrowseCategories, onHowToPlay, onComingSoon }) => {
  const { settings, user } = useGame();

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-lg mx-auto">
      <div className="bg-white dark:bg-[#2D2D2D] p-6 rounded-[10px] shadow-sm mb-8 border border-slate-100 dark:border-white/5 card-shadow">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-8 h-8 rounded-[8px] bg-[#6D5BFF]/10 flex items-center justify-center text-[#6D5BFF]">
            <ShieldCheck size={18} />
          </div>
          <h2 className="text-xl font-black tracking-tight text-[#2D2D2D] dark:text-white uppercase">Authenticated</h2>
        </div>
        <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">Welcome, Agent <span className="text-[#6D5BFF] font-black">{user?.name.split(' ')[0] || 'Unknown'}</span>. Prepare for your next infiltration.</p>
      </div>

      <div className="space-y-6">
        <button
          onClick={onStartNew}
          className="w-full relative overflow-hidden bg-gradient-to-br from-[#6D5BFF] to-[#FF4D6D] text-white p-8 rounded-[10px] text-left group shadow-xl active:scale-95 transition-all duration-300 animate-pulse-subtle"
        >
          <div className="absolute -bottom-4 -right-4 p-8 text-white/10 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
            <Play size={120} fill="currentColor" strokeWidth={0} />
          </div>
          <div className="relative z-10">
            <h3 className="text-3xl font-black mb-1 tracking-tighter uppercase">Start Mission</h3>
            <p className="text-white/80 font-bold text-sm leading-tight flex items-center">
              Local Multiplayer Mode <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </p>
          </div>
        </button>

        <div className="grid grid-cols-2 gap-4">
          <MenuCard
            icon={<BookOpen size={24} />}
            title="Dossiers"
            subtitle="Word Library"
            onClick={onBrowseCategories}
            gradient="from-indigo-600 to-blue-500"
          />
          <MenuCard
            icon={<Users size={24} />}
            title="Briefing"
            subtitle="How to Play"
            onClick={onHowToPlay}
            gradient="from-amber-500 to-orange-600"
          />
        </div>

        <button
          onClick={onComingSoon}
          className="w-full flex items-center justify-between p-5 bg-white dark:bg-[#2D2D2D] border border-slate-100 dark:border-white/5 rounded-[10px] card-shadow active:scale-[0.98] transition-all"
        >
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-slate-50 dark:bg-[#121212]/50 text-[#6D5BFF] rounded-[10px] flex items-center justify-center">
              <Globe size={24} />
            </div>
            <div className="text-left">
              <p className="font-bold text-[#2D2D2D] dark:text-white text-sm">Global Network</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Online Expansion</p>
            </div>
          </div>
          <span className="text-[#6D5BFF] font-black text-[9px] bg-[#6D5BFF]/10 px-3 py-1.5 rounded-[6px] uppercase tracking-widest">Coming Soon</span>
        </button>
      </div>
    </div>
  );
};

const MenuCard: React.FC<{ icon: React.ReactNode; title: string; subtitle: string; onClick: () => void; gradient: string }> = ({ icon, title, subtitle, onClick, gradient }) => (
  <button
    onClick={onClick}
    className="bg-white dark:bg-[#2D2D2D] p-5 rounded-[10px] text-left shadow-sm hover:shadow-md active:scale-95 transition-all group border border-slate-100 dark:border-white/5 card-shadow"
  >
    <div className={`w-12 h-12 bg-gradient-to-br ${gradient} text-white rounded-[10px] flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
      {icon}
    </div>
    <h3 className="font-black text-[#2D2D2D] dark:text-white text-md tracking-tight uppercase">{title}</h3>
    <p className="text-[10px] font-bold text-slate-400 mt-0.5 uppercase tracking-wide">{subtitle}</p>
  </button>
);

export default HomePage;
