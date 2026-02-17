
import React, { useState } from 'react';
import { GameProvider, useGame } from './store/gameStore';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import HomePage from './pages/HomePage';
import CategoriesPage from './pages/CategoriesPage';
import SettingsPage from './pages/SettingsPage';
import SetupPage from './pages/SetupPage';
import GameFlow from './pages/GameFlow';
import StatisticsPage from './pages/StatisticsPage';
import ComingSoonPage from './pages/ComingSoonPage';
import { Loader2 } from 'lucide-react';
import Logo from './components/Logo';

const AppContent: React.FC = () => {
  const { user, authLoading, gameState, settings } = useGame();
  const [activeTab, setActiveTab] = useState<'home' | 'categories' | 'settings' | 'setup' | 'help' | 'signup' | 'login' | 'coming_soon' | 'stats'>('home');
  const [preSelectedCategory, setPreSelectedCategory] = useState<string | null>(null);

  if (authLoading) {
    return (
      <div className={`fixed inset-0 flex flex-col items-center justify-center ${settings.darkMode ? 'bg-slate-950' : 'bg-white'}`}>
        <Logo variant="icon" theme={settings.darkMode ? 'dark' : 'light'} className="mb-12 animate-pulse" />
        <Loader2 className="animate-spin text-indigo-600" size={32} />
      </div>
    );
  }

  if (!user) {
    if (activeTab === 'signup') return <SignupPage onLogin={() => setActiveTab('home')} />;
    if (activeTab === 'coming_soon') return <ComingSoonPage onBack={() => setActiveTab('home')} />;
    return <LoginPage onSignup={() => setActiveTab('signup')} onComingSoon={() => setActiveTab('coming_soon')} />;
  }

  if (activeTab === 'coming_soon') return <ComingSoonPage onBack={() => setActiveTab('home')} />;

  if (gameState) {
    return (
      <Layout showNav={false}>
        <GameFlow />
      </Layout>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomePage 
            onStartNew={() => setActiveTab('setup')} 
            onBrowseCategories={() => setActiveTab('categories')}
            onHowToPlay={() => setActiveTab('help')}
            onComingSoon={() => setActiveTab('coming_soon')}
          />
        );
      case 'categories':
        return (
          <CategoriesPage 
            onSelect={(id) => {
              setPreSelectedCategory(id);
              setActiveTab('setup');
            }} 
            onBack={() => setActiveTab('home')}
          />
        );
      case 'setup':
        return (
          <SetupPage 
            initialCategoryId={preSelectedCategory} 
            onCancel={() => {
              setPreSelectedCategory(null);
              setActiveTab('home');
            }} 
          />
        );
      case 'stats':
        return <StatisticsPage />;
      case 'settings':
        return <SettingsPage />;
      case 'help':
        return (
          <div className="animate-in slide-in-from-bottom-4 duration-500 pb-10">
            <h2 className="text-3xl font-extrabold tracking-tight mb-8 mt-4 text-slate-900 dark:text-white">How to Play</h2>
            <div className="space-y-8">
              <RuleStep number="1" title="Pass the Phone" description="Sit in a circle. The host sets up the game and passes the device around." />
              <RuleStep number="2" title="Reveal Roles" description="Each player views their role in secret. Normal agents see a word; impostors see a cryptic hint." />
              <RuleStep number="3" title="Interrogate" description="Discuss the category. Ask vague questions to expose the fraud without giving away the word." />
              <RuleStep number="4" title="Identify & Vote" description="The impostor must blend in and guess the word. At the end, vote to eliminate the suspect." />
            </div>
            <button 
              onClick={() => setActiveTab('home')}
              className="w-full py-6 mt-12 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[2.5rem] font-black text-xl shadow-xl active:scale-[0.98] transition-all"
            >
              Start Mission
            </button>
          </div>
        );
      default:
        return <HomePage onStartNew={() => setActiveTab('setup')} onBrowseCategories={() => setActiveTab('categories')} onHowToPlay={() => setActiveTab('help')} onComingSoon={() => setActiveTab('coming_soon')} />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab === 'setup' ? 'home' : (activeTab as any)} 
      onTabChange={(tab) => {
        setPreSelectedCategory(null);
        setActiveTab(tab as any);
      }}
    >
      {renderContent()}
    </Layout>
  );
};

const RuleStep: React.FC<{ number: string; title: string; description: string }> = ({ number, title, description }) => (
  <div className="flex items-start space-x-5">
    <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex-shrink-0 flex items-center justify-center font-black text-xl shadow-lg">
      {number}
    </div>
    <div>
      <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">{title}</h3>
      <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mt-1">{description}</p>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
};

export default App;
