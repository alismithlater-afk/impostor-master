
import React, { useState } from 'react';
import { useGame } from '../store/gameStore';
import Logo from '../components/Logo';
import { Mail, Lock, Loader2, AlertCircle } from 'lucide-react';

interface LoginPageProps {
  onSignup: () => void;
  onComingSoon: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onSignup, onComingSoon }) => {
  const { login, settings } = useGame();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill all fields');
      return;
    }
    setError('');
    setLoading(true);
    const result = await login(email, password);
    setLoading(false);
    if (!result.success) {
      setError(result.message || 'Invalid email or password');
    }
  };

  return (
    <div className={`fixed inset-0 flex flex-col items-center justify-center p-6 z-[100] transition-colors duration-500 overflow-y-auto ${settings.darkMode ? 'bg-[#121212]' : 'bg-[#F7F7FA]'}`}>
      <div className="w-full max-w-md bg-white dark:bg-[#2D2D2D] p-8 rounded-[10px] shadow-xl border border-slate-100 dark:border-white/5 my-auto animate-in zoom-in-95 duration-500">
        <div className="mb-10 flex flex-col items-center text-center">
          <Logo variant="icon" theme={settings.darkMode ? 'dark' : 'light'} className="mb-6" />
          <h2 className="text-2xl font-black text-[#2D2D2D] dark:text-white mb-2 uppercase tracking-tight">Agent Login</h2>
          <p className="text-slate-400 font-medium text-sm">Secure access to the operative network.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <div className={`flex items-center space-x-3 p-4 bg-slate-50 dark:bg-[#121212]/50 border border-slate-200 dark:border-white/10 rounded-[10px] focus-within:ring-2 focus-within:ring-[#6D5BFF]/30 transition-all ${error ? 'border-red-200' : ''}`}>
              <Mail size={18} className="text-slate-400" />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-none w-full font-bold focus:ring-0 text-slate-900 dark:text-white text-sm"
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className={`flex items-center space-x-3 p-4 bg-slate-50 dark:bg-[#121212]/50 border border-slate-200 dark:border-white/10 rounded-[10px] focus-within:ring-2 focus-within:ring-[#6D5BFF]/30 transition-all ${error ? 'border-red-200' : ''}`}>
              <Lock size={18} className="text-slate-400" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-transparent border-none w-full font-bold focus:ring-0 text-slate-900 dark:text-white text-sm"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-start space-x-2 p-3 bg-red-50 dark:bg-red-950/20 rounded-[10px] border border-red-100 animate-in slide-in-from-top-2">
              <AlertCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
              <div className="text-xs text-red-500 font-bold leading-relaxed">{error}</div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-[#6D5BFF] to-[#FF4D6D] text-white rounded-[10px] font-black text-lg shadow-lg active:scale-95 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 mt-6 uppercase tracking-widest"
          >
            {loading ? <Loader2 size={24} className="animate-spin" /> : <span>Login</span>}
          </button>
        </form>

        <div className="mt-8 space-y-4 text-center">
          <button
            onClick={onSignup}
            className="text-[#6D5BFF] font-black uppercase tracking-widest text-xs hover:underline"
          >
            Create New Account
          </button>

          <div className="flex items-center justify-center space-x-4">
            <div className="h-[1px] bg-slate-100 dark:bg-white/5 flex-1"></div>
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">or</span>
            <div className="h-[1px] bg-slate-100 dark:bg-white/5 flex-1"></div>
          </div>

          <button
            onClick={onComingSoon}
            className="w-full py-4 text-slate-500 font-bold border border-slate-200 dark:border-white/5 rounded-[10px] hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-sm uppercase tracking-widest"
          >
            Coming Soon: Online
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
