
import React from 'react';
import { Home, Grid, Settings as SettingsIcon, LogOut, Info, BarChart3 } from 'lucide-react';
import { useGame } from '../store/gameStore';
import Logo from './Logo';

interface LayoutProps {
  children: React.ReactNode;
  activeTab?: 'home' | 'categories' | 'settings' | 'game' | 'help' | 'stats';
  onTabChange?: (tab: 'home' | 'categories' | 'settings' | 'help' | 'stats') => void;
  showNav?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange, showNav = true }) => {
  const { settings, isAuthenticated } = useGame();

  return (
    <div className={`h-full w-full flex flex-col transition-colors duration-500 ease-in-out overflow-hidden bg-soft-gradient ${settings.darkMode ? 'bg-[#121212] text-white dark' : 'bg-[#F7F7FA] text-[#2D2D2D]'}`}>
      <header className="px-6 pt-10 pb-4 flex justify-between items-center z-40 max-w-2xl mx-auto w-full flex-shrink-0">
        <div className="flex items-center space-x-2">
          <Logo variant="icon" theme={settings.darkMode ? 'dark' : 'light'} className="scale-75 origin-left" />
          <span className="font-black tracking-tight text-lg uppercase opacity-80">Impostor Master</span>
        </div>
        <div className="flex items-center space-x-2">
           {/* Logout button removed as requested */}
        </div>
      </header>

      <main className="flex-1 px-6 pb-32 overflow-y-auto no-scrollbar relative max-w-2xl mx-auto w-full scroll-smooth animate-in fade-in duration-500">
        {children}
      </main>

      {showNav && isAuthenticated && (
        <div className="fixed bottom-0 left-0 right-0 p-6 z-50 pointer-events-none">
          <nav className="max-w-md mx-auto bg-white/90 dark:bg-[#2D2D2D]/90 backdrop-blur-xl border border-white/20 dark:border-white/5 rounded-[20px] p-2 px-6 flex justify-between items-center shadow-2xl pointer-events-auto transition-transform duration-500 translate-y-0 animate-in slide-in-from-bottom-10">
            <NavItem
              icon={<Home size={22} />}
              label="Home"
              active={activeTab === 'home'}
              onClick={() => onTabChange?.('home')}
            />
            <NavItem
              icon={<Grid size={22} />}
              label="Library"
              active={activeTab === 'categories'}
              onClick={() => onTabChange?.('categories')}
            />
            <NavItem
              icon={<BarChart3 size={22} />}
              label="Stats"
              active={activeTab === 'stats'}
              onClick={() => onTabChange?.('stats')}
            />
            <NavItem
              icon={<SettingsIcon size={22} />}
              label="Settings"
              active={activeTab === 'settings'}
              onClick={() => onTabChange?.('settings')}
            />
          </nav>
        </div>
      )}
    </div>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active: boolean; onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center py-2 transition-all relative ${active ? 'text-[#6D5BFF] scale-105' : 'text-slate-400 dark:text-slate-500'}`}
  >
    <div className={`p-1.5 rounded-[10px] transition-all duration-300 ${active ? 'bg-[#6D5BFF]/10' : ''}`}>
      {icon}
    </div>
    <span className={`text-[9px] font-bold uppercase tracking-widest mt-1 transition-opacity ${active ? 'opacity-100' : 'opacity-0'}`}>
      {label}
    </span>
    {active && (
      <div className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#6D5BFF] to-[#FF4D6D]"></div>
    )}
  </button>
);

export default Layout;
