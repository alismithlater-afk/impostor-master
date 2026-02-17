
import React, { useState, useEffect } from 'react';
import { Users, Shield, Hash, Timer, ArrowRight, X, Plus, Shuffle, ChevronDown, Flame, Pizza, Star, Zap, Film, Cpu, Save, Trash2, Database } from 'lucide-react';
import { useGame } from '../store/gameStore';

const IconMap: Record<string, any> = { Flame, Pizza, Star, Zap, Film, Cpu, Shield };

interface SetupPageProps {
  initialCategoryId?: string | null;
  onCancel: () => void;
}

const SetupPage: React.FC<SetupPageProps> = ({ initialCategoryId, onCancel }) => {
  const { createGame, settings, allCategories, user, savePlayerName, deleteSavedPlayer } = useGame();

  const [playerNames, setPlayerNames] = useState<string[]>(['Agent 1', 'Agent 2', 'Agent 3']);
  const [selectedCategoryId, setSelectedCategoryId] = useState(initialCategoryId || 'random');
  const [impostorCount, setImpostorCount] = useState(settings.defaultImpostorCount);
  const [timerLength, setTimerLength] = useState(settings.defaultTimer);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isNameModalOpen, setIsNameModalOpen] = useState<{ open: boolean, index: number }>({ open: false, index: -1 });

  const selectedCategory = selectedCategoryId === 'random'
    ? { name: 'Random Selection', id: 'random', iconName: 'Shuffle', color: 'from-[#6D5BFF] to-[#FF4D6D]' }
    : allCategories.find(c => c.id === selectedCategoryId);

  const addPlayer = () => {
    if (playerNames.length < 12) {
      setPlayerNames([...playerNames, `Agent ${playerNames.length + 1}`]);
    }
  };

  const removePlayer = (index: number) => {
    if (playerNames.length > 3) {
      const newList = [...playerNames];
      newList.splice(index, 1);
      setPlayerNames(newList);
    }
  };

  const handleUpdateName = (index: number, name: string) => {
    const newList = [...playerNames];
    newList[index] = name;
    setPlayerNames(newList);
  };

  const pickSavedName = (name: string) => {
    handleUpdateName(isNameModalOpen.index, name);
    setIsNameModalOpen({ open: false, index: -1 });
  };

  const handleStart = () => {
    playerNames.forEach(name => {
      if (name.trim()) savePlayerName(name.trim());
    });
    createGame(playerNames, selectedCategoryId, impostorCount, timerLength);
  };

  const SelectedIcon = selectedCategory?.iconName === 'Shuffle' ? Shuffle : (selectedCategory?.iconName && IconMap[selectedCategory.iconName]) || Hash;

  return (
    <div className="animate-in slide-in-from-right duration-500 pb-24 max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-8 mt-4">
        <h2 className="text-2xl font-black tracking-tight text-[#2D2D2D] dark:text-white uppercase">Mission Config</h2>
        <button onClick={onCancel} className="p-3 bg-white dark:bg-[#2D2D2D] rounded-[10px] text-slate-400 active:scale-90 shadow-sm transition-all border border-slate-100 dark:border-white/5">
          <X size={20} />
        </button>
      </div>

      <div className="space-y-6">
        <section>
          <Label label="Operation Dossier" />
          <button
            onClick={() => setIsCategoryModalOpen(true)}
            className="w-full bg-white dark:bg-[#2D2D2D] border border-slate-100 dark:border-white/5 p-4 rounded-[10px] flex items-center justify-between shadow-sm active:scale-[0.98] transition-all hover:border-[#6D5BFF]/30"
          >
            <div className="flex items-center space-x-4">
              <div className={`w-12 h-12 bg-gradient-to-br ${(selectedCategory as any)?.color || 'from-[#6D5BFF] to-[#FF4D6D]'} rounded-[10px] flex items-center justify-center text-white shadow-md`}>
                <SelectedIcon size={24} />
              </div>
              <div className="text-left">
                <p className="font-black text-[#2D2D2D] dark:text-white text-lg tracking-tight leading-tight">{selectedCategory?.name}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Change Dossier</p>
              </div>
            </div>
            <ChevronDown size={20} className="text-slate-300" />
          </button>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <Label label={`Field Agents (${playerNames.length})`} />
            <button
              onClick={addPlayer}
              className="text-[10px] font-black text-[#6D5BFF] bg-[#6D5BFF]/10 px-4 py-2 rounded-[8px] flex items-center space-x-1.5 uppercase tracking-widest active:scale-95 transition-all"
            >
              <Plus size={14} /> <span>Recruit</span>
            </button>
          </div>
          <div className="space-y-2">
            {playerNames.map((name, i) => (
              <div key={i} className="flex items-center space-x-2 animate-in fade-in slide-in-from-top-1 duration-200">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => handleUpdateName(i, e.target.value)}
                    className="w-full bg-white dark:bg-[#2D2D2D] border border-slate-200 dark:border-white/10 px-4 py-4 rounded-[10px] font-bold shadow-sm focus:ring-2 focus:ring-[#6D5BFF]/30 text-[#2D2D2D] dark:text-white transition-all text-sm"
                  />
                  <button
                    onClick={() => setIsNameModalOpen({ open: true, index: i })}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-300 hover:text-[#6D5BFF] transition-colors"
                  >
                    <Database size={16} />
                  </button>
                </div>
                {playerNames.length > 3 && (
                  <button onClick={() => removePlayer(i)} className="p-3 text-slate-300 hover:text-[#FF4D6D] transition-colors">
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-4">
          <section>
            <Label label="Traitors" />
            <div className="flex items-center justify-between bg-white dark:bg-[#2D2D2D] p-1.5 rounded-[10px] shadow-sm border border-slate-200 dark:border-white/10">
              <AdjustButton onClick={() => setImpostorCount(Math.max(1, impostorCount - 1))} icon="-" />
              <span className="font-black text-xl text-[#2D2D2D] dark:text-white px-2">{impostorCount}</span>
              <AdjustButton onClick={() => setImpostorCount(Math.min(playerNames.length - 1, impostorCount + 1))} icon="+" />
            </div>
          </section>

          <section>
            <Label label="Debrief Timer" />
            <select
              value={timerLength}
              onChange={(e) => setTimerLength(Number(e.target.value))}
              className="w-full h-[56px] bg-white dark:bg-[#2D2D2D] px-4 rounded-[10px] shadow-sm border-slate-200 dark:border-white/10 font-black text-[#2D2D2D] dark:text-white appearance-none text-sm focus:ring-2 focus:ring-[#6D5BFF]/30 transition-all cursor-pointer"
            >
              <option value={0}>Off</option>
              <option value={60}>1 Minute</option>
              <option value={120}>2 Minutes</option>
              <option value={300}>5 Minutes</option>
            </select>
          </section>
        </div>

        <div className="pt-6">
          <button
            onClick={handleStart}
            className="w-full py-5 bg-gradient-to-r from-[#6D5BFF] to-[#FF4D6D] text-white rounded-[10px] font-black text-xl flex items-center justify-center space-x-3 shadow-xl active:scale-95 transition-all hover:brightness-110 animate-pulse-subtle uppercase tracking-widest"
          >
            <span>Deploy</span>
            <ArrowRight size={24} />
          </button>
          <button
            onClick={onCancel}
            className="w-full py-4 mt-3 text-slate-400 dark:text-slate-500 font-bold border border-slate-200 dark:border-white/10 rounded-[10px] hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-xs uppercase tracking-[0.2em]"
          >
            Abort Config
          </button>
        </div>
      </div>

      {/* Memory Bank Modal */}
      {isNameModalOpen.open && (
        <Modal onClose={() => setIsNameModalOpen({ open: false, index: -1 })} title="Agent Aliases">
          <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1 no-scrollbar">
            {user?.globalNames.map(name => (
              <button
                key={name}
                onClick={() => pickSavedName(name)}
                className="p-4 bg-slate-50 dark:bg-[#121212] rounded-[10px] font-bold text-slate-600 dark:text-white text-xs hover:bg-[#6D5BFF]/10 hover:text-[#6D5BFF] transition-all border border-transparent hover:border-[#6D5BFF]/20 flex items-center justify-between"
              >
                <span className="truncate">{name}</span>
              </button>
            ))}
            {(!user?.globalNames || user.globalNames.length === 0) && (
              <p className="col-span-2 text-center text-slate-400 dark:text-slate-500 text-[10px] font-bold py-6 uppercase tracking-widest">Global database empty</p>
            )}
          </div>
        </Modal>
      )}

      {/* Category Selection Modal */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-[150] bg-[#121212]/70 backdrop-blur-md flex items-end animate-in fade-in duration-300">
          <div className="w-full bg-[#F7F7FA] dark:bg-[#2D2D2D] rounded-t-[20px] p-8 max-h-[80vh] overflow-y-auto no-scrollbar animate-in slide-in-from-bottom-24 duration-500 shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black text-[#2D2D2D] dark:text-white uppercase tracking-tight">Mission Dossiers</h3>
              <button onClick={() => setIsCategoryModalOpen(false)} className="p-2 text-slate-300 hover:text-[#FF4D6D] transition-colors"><X size={24}/></button>
            </div>
            <div className="grid grid-cols-1 gap-3 pb-8">
              <CategoryBtn active={selectedCategoryId === 'random'} onClick={() => { setSelectedCategoryId('random'); setIsCategoryModalOpen(false); }} icon={<Shuffle size={20}/>} title="RNG Protocol" subtitle="Full Randomness" color="bg-slate-900" />
              {allCategories.map(cat => (
                <CategoryBtn
                  key={cat.id}
                  active={selectedCategoryId === cat.id}
                  onClick={() => { setSelectedCategoryId(cat.id); setIsCategoryModalOpen(false); }}
                  icon={cat.iconName && IconMap[cat.iconName] ? React.createElement(IconMap[cat.iconName], { size: 20 }) : <Hash size={20}/>}
                  title={cat.name}
                  subtitle={cat.description}
                  color={(cat as any).color}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Label: React.FC<{ label: string }> = ({ label }) => (
  <h3 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2 px-1">{label}</h3>
);

const AdjustButton: React.FC<{ onClick: () => void, icon: string }> = ({ onClick, icon }) => (
  <button onClick={onClick} className="w-10 h-10 rounded-[8px] bg-slate-50 dark:bg-[#121212] flex items-center justify-center font-black text-[#2D2D2D] dark:text-white active:scale-90 transition-all text-xl border border-slate-200 dark:border-white/5">{icon}</button>
);

const Modal: React.FC<{ onClose: () => void, title: string, children: React.ReactNode }> = ({ onClose, title, children }) => (
  <div className="fixed inset-0 z-[200] bg-[#121212]/80 backdrop-blur-lg flex items-center justify-center p-6 animate-in fade-in">
    <div className="w-full max-w-sm bg-white dark:bg-[#2D2D2D] rounded-[10px] p-8 animate-in zoom-in-95 duration-300 shadow-2xl border border-slate-100 dark:border-white/5">
      <h3 className="text-lg font-black mb-6 text-[#2D2D2D] dark:text-white tracking-tight uppercase">{title}</h3>
      {children}
      <button onClick={onClose} className="w-full mt-6 py-4 bg-slate-50 dark:bg-[#121212] rounded-[10px] font-black text-slate-400 uppercase tracking-widest text-[10px]">Close Database</button>
    </div>
  </div>
);

const CategoryBtn: React.FC<{ active: boolean, onClick: () => void, icon: React.ReactNode, title: string, subtitle: string, color: string }> = ({ active, onClick, icon, title, subtitle, color }) => (
  <button
    onClick={onClick}
    className={`w-full p-4 rounded-[10px] text-left flex items-center space-x-4 transition-all border-2 ${active ? 'bg-[#6D5BFF]/10 border-[#6D5BFF]' : 'bg-white dark:bg-[#121212] border-transparent shadow-sm'}`}
  >
    <div className={`w-10 h-10 rounded-[8px] flex items-center justify-center bg-gradient-to-br ${color} text-white shadow-md`}>
      {icon}
    </div>
    <div className="flex-1">
      <p className={`font-black text-md tracking-tight ${active ? 'text-[#6D5BFF]' : 'text-[#2D2D2D] dark:text-white uppercase'}`}>{title}</p>
      <p className="text-[10px] font-bold text-slate-400 truncate uppercase tracking-widest">{subtitle}</p>
    </div>
  </button>
);

export default SetupPage;
