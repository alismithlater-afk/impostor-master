
import React, { useState } from 'react';
import { ChevronRight, ArrowLeft, Plus, X, Hash, Flame, Pizza, Star, Zap, Film, Cpu } from 'lucide-react';
import { useGame } from '../store/gameStore';

const IconMap: Record<string, any> = {
  Flame, Pizza, Star, Zap, Film, Cpu
};

interface CategoriesPageProps {
  onBack: () => void;
}

const CategoriesPage: React.FC<CategoriesPageProps> = ({ onBack }) => {
  const { allCategories, addWordToCategory } = useGame();
  const [expandedCategoryId, setExpandedCategoryId] = useState<string | null>(null);
  const [isAddWordModalOpen, setIsAddWordModalOpen] = useState(false);

  // Add Word Form
  const [newWord, setNewWord] = useState('');
  const [newHint, setNewHint] = useState('');

  const handleAddWord = () => {
    if (expandedCategoryId && newWord && newHint) {
      addWordToCategory(expandedCategoryId, newWord, newHint);
      setNewWord('');
      setNewHint('');
      setIsAddWordModalOpen(false);
    }
  };

  const expandedCategory = allCategories.find(c => c.id === expandedCategoryId);

  return (
    <div className="animate-in slide-in-from-left duration-500 pb-20">
      <div className="flex items-center space-x-4 mb-8 mt-4">
        <button onClick={expandedCategoryId ? () => setExpandedCategoryId(null) : onBack} className="p-2 -ml-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 rounded-full transition-colors">
          <ArrowLeft />
        </button>
        <h2 className="text-3xl font-black tracking-tight text-[#2D2D2D] dark:text-white uppercase">
          {expandedCategoryId ? 'Dossier Intel' : 'Word Library'}
        </h2>
      </div>

      {!expandedCategoryId ? (
        <div className="grid grid-cols-1 gap-4">
          {allCategories.map(category => {
            const CatIcon = (category.iconName && IconMap[category.iconName]) || Hash;
            const colorClass = (category as any).color || 'from-indigo-600 to-cyan-500';

            return (
              <button
                key={category.id}
                onClick={() => setExpandedCategoryId(category.id)}
                className="w-full bg-white dark:bg-[#2D2D2D] p-5 rounded-[10px] text-left border border-slate-100 dark:border-white/5 shadow-sm flex items-center space-x-4 active:scale-[0.98] transition-all hover:shadow-md group"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${colorClass} rounded-[10px] flex-shrink-0 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform`}>
                  <CatIcon size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-black text-[#2D2D2D] dark:text-white uppercase tracking-tight leading-tight">{category.name}</h3>
                  <p className="text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">{category.words.length} Records</p>
                </div>
                <ChevronRight size={20} className="text-slate-200 dark:text-slate-700" />
              </button>
            );
          })}
        </div>
      ) : (
        <div className="animate-in fade-in zoom-in-95 duration-300">
          <div className="bg-white dark:bg-[#2D2D2D] p-6 rounded-[10px] border border-slate-100 dark:border-white/5 mb-6 card-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 bg-gradient-to-br ${(expandedCategory as any)?.color} rounded-[8px] flex items-center justify-center text-white`}>
                  {expandedCategory?.iconName && IconMap[expandedCategory.iconName] ? React.createElement(IconMap[expandedCategory.iconName], { size: 20 }) : <Hash size={20}/>}
                </div>
                <h3 className="text-xl font-black text-[#2D2D2D] dark:text-white uppercase tracking-tight">{expandedCategory?.name}</h3>
              </div>
              <button
                onClick={() => setIsAddWordModalOpen(true)}
                className="w-10 h-10 bg-[#6D5BFF] text-white rounded-[10px] flex items-center justify-center shadow-lg active:scale-90 transition-all"
              >
                <Plus size={20} />
              </button>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-6">{expandedCategory?.description}</p>

            <div className="flex flex-wrap gap-2">
              {expandedCategory?.words.map(w => (
                <span key={w} className="px-3 py-1.5 bg-slate-50 dark:bg-[#121212] border border-slate-100 dark:border-white/5 rounded-[6px] text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                  {w}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {isAddWordModalOpen && (
        <div className="fixed inset-0 z-[200] bg-[#121212]/80 backdrop-blur-lg flex items-center justify-center p-6 animate-in fade-in">
          <div className="w-full max-w-sm bg-white dark:bg-[#2D2D2D] rounded-[10px] p-8 shadow-2xl animate-in zoom-in-95 duration-300 border border-slate-100 dark:border-white/5">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-black text-[#2D2D2D] dark:text-white uppercase tracking-tight">Expand Archive</h3>
              <button onClick={() => setIsAddWordModalOpen(false)} className="p-2 text-slate-300"><X size={20}/></button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">New Target Word</p>
                <input
                  type="text"
                  value={newWord}
                  onChange={e => setNewWord(e.target.value)}
                  className="w-full p-4 bg-slate-50 dark:bg-[#121212] border border-slate-100 dark:border-white/5 rounded-[10px] font-bold dark:text-white focus:ring-2 focus:ring-[#6D5BFF]/30 transition-all text-sm"
                  placeholder="e.g. Inception"
                />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Cryptic Hint</p>
                <textarea
                  value={newHint}
                  onChange={e => setNewHint(e.target.value)}
                  className="w-full p-4 bg-slate-50 dark:bg-[#121212] border border-slate-100 dark:border-white/5 rounded-[10px] font-bold dark:text-white focus:ring-2 focus:ring-[#6D5BFF]/30 transition-all text-sm h-24"
                  placeholder="Vague clue for the traitor..."
                />
              </div>
              <button
                onClick={handleAddWord}
                className="w-full py-4 bg-gradient-to-r from-[#6D5BFF] to-[#FF4D6D] text-white rounded-[10px] font-black text-md shadow-xl active:scale-95 transition-all mt-4 uppercase tracking-widest"
              >
                Insert Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoriesPage;
