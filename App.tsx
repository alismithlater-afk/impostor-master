
import React, { useState, useEffect } from 'react';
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
import LanguageSelectionPage from './pages/LanguageSelectionPage';
import { Loader2 } from 'lucide-react';
import Logo from './components/Logo';

const AppContent: React.FC = () => {
  const { user, authLoading, gameState, settings, t } = useGame();
  const [activeTab, setActiveTab] = useState<'home' | 'categories' | 'settings' | 'setup' | 'help' | 'signup' | 'login' | 'coming_soon' | 'stats'>('home');
  const [preSelectedCategory, setPreSelectedCategory] = useState<string | null>(null);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  if (authLoading) {
    return (
      <div className={`fixed inset-0 flex flex-col items-center justify-center ${settings.darkMode ? 'bg-slate-950' : 'bg-white'}`}>
        <Logo variant="icon" theme={settings.darkMode ? 'dark' : 'light'} className="mb-12 animate-pulse" />
        <Loader2 className="animate-spin text-indigo-600" size={32} />
      </div>
    );
  }

  if (!settings.language) {
    return <LanguageSelectionPage onComplete={() => setActiveTab('home')} />;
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
        return <SettingsPage installPrompt={deferredPrompt} onInstall={handleInstall} />;
      case 'help':
        return (
          <div className="animate-in slide-in-from-bottom-4 duration-500 pb-10">
            <h2 className="text-3xl font-extrabold tracking-tight mb-8 mt-4 text-slate-900 dark:text-white">{t('how_to_play')}</h2>
            <div className="space-y-8">
              <RuleStep number="1" title={t('rule_1_title')} description={t('rule_1_desc')} />
              <RuleStep number="2" title={t('rule_2_title')} description={t('rule_2_desc')} />
              <RuleStep number="3" title={t('rule_3_title')} description={t('rule_3_desc')} />
              <RuleStep number="4" title={t('rule_4_title')} description={t('rule_4_desc')} />
            </div>
            <button 
              onClick={() => setActiveTab('home')}
              className="w-full py-6 mt-12 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[2.5rem] font-black text-xl shadow-xl active:scale-[0.98] transition-all"
            >
              {t('start_mission')}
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
  <div className="flex items-start space-x-5 rtl:space-x-reverse">
    <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex-shrink-0 flex items-center justify-center font-black text-xl shadow-lg">
      {number}
    </div>
    <div className="flex-1">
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
