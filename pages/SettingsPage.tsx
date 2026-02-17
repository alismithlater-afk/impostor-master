
import React, { useState } from 'react';
import { Moon, Volume2, Zap, Clock, Shield, ChevronRight, FileText, Lock, Plus, Trash2 } from 'lucide-react';
import { useGame } from '../store/gameStore';

const SettingsPage: React.FC = () => {
  const { settings, updateSettings, user, addGlobalName, removeGlobalName } = useGame();
  const [newName, setNewName] = useState('');

  const handleAddName = () => {
    if (newName.trim()) {
      addGlobalName(newName.trim());
      setNewName('');
    }
  };

  return (
    <div className="animate-in slide-in-from-right duration-500 max-w-lg mx-auto pb-10">
      <h2 className="text-3xl font-black tracking-tight text-[#2D2D2D] dark:text-white mb-10 mt-4 uppercase">System Config</h2>

      <div className="space-y-8">
        <section>
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 px-2">Sensory Preferences</h3>
          <div className="bg-white dark:bg-[#2D2D2D] rounded-[10px] shadow-sm border border-slate-100 dark:border-white/5 overflow-hidden card-shadow">
            <ToggleSetting
              icon={<Moon size={20} />}
              label="Dark Mode"
              value={settings.darkMode}
              onChange={(v) => updateSettings({ darkMode: v })}
            />
            <Divider />
            <ToggleSetting
              icon={<Volume2 size={20} />}
              label="Sound Intel"
              value={settings.soundEffects}
              onChange={(v) => updateSettings({ soundEffects: v })}
            />
            <Divider />
            <ToggleSetting
              icon={<Zap size={20} />}
              label="Low Motion"
              value={settings.animationIntensity === 'reduced'}
              onChange={(v) => updateSettings({ animationIntensity: v ? 'reduced' : 'normal' })}
            />
          </div>
        </section>

        <section>
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 px-2">Global Operative Registry</h3>
          <div className="bg-white dark:bg-[#2D2D2D] rounded-[10px] shadow-sm border border-slate-100 dark:border-white/5 overflow-hidden card-shadow p-6 space-y-4">
            <div className="flex space-x-2">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="New Agent Alias..."
                className="flex-1 bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-[10px] px-4 py-3 font-bold text-sm dark:text-white focus:ring-2 focus:ring-[#6D5BFF]/30 transition-all"
              />
              <button
                onClick={handleAddName}
                className="w-12 h-12 bg-[#6D5BFF] text-white rounded-[10px] flex items-center justify-center shadow-lg active:scale-90 transition-all"
              >
                <Plus size={24} />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {user?.globalNames.map(name => (
                <div key={name} className="flex items-center space-x-2 bg-slate-100 dark:bg-white/5 px-3 py-2 rounded-[8px] border border-slate-200 dark:border-white/10">
                  <span className="text-[11px] font-black uppercase text-slate-600 dark:text-slate-300">{name}</span>
                  <button onClick={() => removeGlobalName(name)} className="text-slate-400 hover:text-[#FF4D6D] transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              {(!user?.globalNames || user.globalNames.length === 0) && (
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest py-4">No persistent aliases saved.</p>
              )}
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 px-2">Mission Defaults</h3>
          <div className="bg-white dark:bg-[#2D2D2D] rounded-[10px] shadow-sm border border-slate-100 dark:border-white/5 overflow-hidden card-shadow">
             <SelectSetting
              icon={<Shield size={20} />}
              label="Default Traitors"
              value={settings.defaultImpostorCount}
              options={[1, 2, 3]}
              onChange={(v) => updateSettings({ defaultImpostorCount: Number(v) })}
             />
             <Divider />
             <SelectSetting
              icon={<Clock size={20} />}
              label="Default Timer"
              value={settings.defaultTimer}
              options={[
                { l: 'Off', v: 0 },
                { l: '1 min', v: 60 },
                { l: '2 mins', v: 120 },
                { l: '5 mins', v: 300 }
              ]}
              onChange={(v) => updateSettings({ defaultTimer: Number(v) })}
             />
          </div>
        </section>

        <section>
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 px-2">Legal & Security</h3>
          <div className="bg-white dark:bg-[#2D2D2D] rounded-[10px] shadow-sm border border-slate-100 dark:border-white/5 overflow-hidden card-shadow">
            <button className="w-full px-6 py-5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
              <div className="flex items-center space-x-4 text-slate-400">
                <FileText size={20} />
                <span className="font-bold text-[#2D2D2D] dark:text-white uppercase tracking-tight text-sm">Terms of Protocol</span>
              </div>
              <ChevronRight size={18} className="text-slate-300" />
            </button>
            <Divider />
            <button className="w-full px-6 py-5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
              <div className="flex items-center space-x-4 text-slate-400">
                <Lock size={20} />
                <span className="font-bold text-[#2D2D2D] dark:text-white uppercase tracking-tight text-sm">Privacy Dossier</span>
              </div>
              <ChevronRight size={18} className="text-slate-300" />
            </button>
          </div>
        </section>

        <div className="text-center text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] space-y-2 pt-8">
          <p>Operative Core v1.3.5</p>
          <p className="opacity-60">Memory Persistence: Optimized.</p>
        </div>
      </div>
    </div>
  );
};

const Divider = () => <div className="h-[1px] bg-slate-100 dark:bg-white/5 ml-14"></div>;

const ToggleSetting: React.FC<{ icon: React.ReactNode; label: string; value: boolean; onChange: (v: boolean) => void }> = ({ icon, label, value, onChange }) => (
  <div className="px-6 py-5 flex items-center justify-between">
    <div className="flex items-center space-x-4">
      <div className="text-slate-400">{icon}</div>
      <span className="font-bold text-[#2D2D2D] dark:text-white uppercase text-sm tracking-tight">{label}</span>
    </div>
    <button
      onClick={() => onChange(!value)}
      className={`w-11 h-6 rounded-full transition-all duration-300 relative ${value ? 'bg-gradient-to-r from-[#6D5BFF] to-[#FF4D6D]' : 'bg-slate-200 dark:bg-[#121212]'}`}
    >
      <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all shadow-md ${value ? 'left-5.5' : 'left-0.5'}`}></div>
    </button>
  </div>
);

const SelectSetting: React.FC<{ icon: React.ReactNode, label: string, value: any, options: any[], onChange: (v: any) => void }> = ({ icon, label, value, options, onChange }) => (
  <div className="px-6 py-5 flex items-center justify-between">
    <div className="flex items-center space-x-4">
      <div className="text-slate-400">{icon}</div>
      <span className="font-bold text-[#2D2D2D] dark:text-white uppercase text-sm tracking-tight">{label}</span>
    </div>
    <div className="relative flex items-center">
      <select
        className="bg-slate-100 dark:bg-[#121212] border-none font-black rounded-[8px] px-3 py-2 text-xs focus:ring-0 dark:text-white appearance-none pr-8 cursor-pointer"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map(opt => (
          <option key={typeof opt === 'object' ? opt.v : opt} value={typeof opt === 'object' ? opt.v : opt}>
            {typeof opt === 'object' ? opt.l : opt}
          </option>
        ))}
      </select>
      <ChevronRight size={14} className="absolute right-2 text-slate-400 rotate-90 pointer-events-none" />
    </div>
  </div>
);

export default SettingsPage;
