
import React from 'react';
import { useGame } from '../store/gameStore';
import { Trophy, TrendingUp, Users, Target, Shield, Skull, ArrowUpRight } from 'lucide-react';
import { PlayerStats } from '../types';

const StatisticsPage: React.FC = () => {
  const { user, settings } = useGame();
  const statsArray = Object.values(user?.stats || {}) as PlayerStats[];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 max-w-lg mx-auto">
      <div className="mb-10 mt-4">
        <h2 className="text-3xl font-black tracking-tight text-[#2D2D2D] dark:text-white">Performance Log</h2>
        <p className="text-slate-400 font-bold text-sm mt-1">Agent mission records.</p>
      </div>

      <div className="space-y-10">
        <div className="grid grid-cols-2 gap-4">
          <StatMiniCard
            icon={<Target size={20} />}
            label="Missions"
            value={statsArray.reduce((acc, s) => acc + s.gamesPlayed, 0).toString()}
            color="bg-[#6D5BFF]/10 text-[#6D5BFF]"
          />
          <StatMiniCard
            icon={<Shield size={20} />}
            label="Network"
            value={user?.savedPlayers.length.toString() || "0"}
            color="bg-[#FF4D6D]/10 text-[#FF4D6D]"
          />
        </div>

        <section className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Roster</h3>
            <span className="text-[9px] font-black text-[#6D5BFF] uppercase tracking-widest flex items-center">Live Sync <TrendingUp size={10} className="ml-1"/></span>
          </div>
          <div className="space-y-3">
            {statsArray.length === 0 ? (
              <div className="bg-white dark:bg-[#2D2D2D] p-12 rounded-2xl border border-transparent shadow-xl shadow-indigo-500/5 text-center">
                <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">No mission data recorded</p>
              </div>
            ) : (
              [...statsArray].sort((a, b) => b.gamesPlayed - a.gamesPlayed).map(s => (
                <div key={s.name} className="bg-white dark:bg-[#2D2D2D] p-5 rounded-2xl shadow-sm border border-transparent hover:border-[#6D5BFF]/20 transition-all group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-slate-50 dark:bg-[#121212] rounded-xl flex items-center justify-center text-[#6D5BFF] font-black text-lg group-hover:bg-[#6D5BFF] group-hover:text-white transition-all">
                        {s.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-black text-[#2D2D2D] dark:text-white leading-tight tracking-tight">{s.name}</h4>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{s.gamesPlayed} Missions</p>
                      </div>
                    </div>
                    <div className="flex space-x-6">
                      <Metric label="WINS" value={s.agentWins + s.impostorWins} color="text-[#6D5BFF]" />
                      <Metric label="CAUGHT" value={s.caughtAsImpostor} color="text-[#FF4D6D]" />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

const Metric: React.FC<{ label: string, value: number, color: string }> = ({ label, value, color }) => (
  <div className="text-right">
    <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest leading-none mb-1">{label}</p>
    <p className={`font-black text-lg leading-none ${color}`}>{value}</p>
  </div>
);

const StatMiniCard: React.FC<{ icon: React.ReactNode, label: string, value: string, color: string }> = ({ icon, label, value, color }) => (
  <div className="bg-white dark:bg-[#2D2D2D] p-6 rounded-2xl shadow-xl shadow-indigo-500/5 border border-white dark:border-white/5 group hover:-translate-y-1 transition-all">
    <div className={`w-10 h-10 ${color} rounded-lg flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
      {icon}
    </div>
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
    <p className="text-3xl font-black text-[#2D2D2D] dark:text-white tracking-tighter">{value}</p>
  </div>
);

export default StatisticsPage;
