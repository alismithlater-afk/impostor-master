
import React, { useState } from 'react';
import { useGame } from '../store/gameStore';
import Logo from '../components/Logo';
import { Mail, Lock, User, Loader2, AlertCircle, ArrowLeft } from 'lucide-react';

interface SignupPageProps {
  onLogin: () => void;
}

const SignupPage: React.FC<SignupPageProps> = ({ onLogin }) => {
  const { signup, settings } = useGame();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill all fields');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }
    setError('');
    setLoading(true);
    const result = await signup(name, email, password);
    setLoading(false);
    if (!result.success) {
      setError(result.message || 'Sign up failed');
    }
  };

  return (
    <div className={`fixed inset-0 flex flex-col items-center justify-center p-6 z-[100] transition-colors duration-500 overflow-y-auto ${settings.darkMode ? 'bg-[#121212]' : 'bg-[#F7F7FA]'}`}>
      <div className="w-full max-w-md bg-white dark:bg-[#2D2D2D] p-8 rounded-2xl shadow-xl shadow-indigo-500/5 animate-in slide-in-from-right duration-500 border border-white/50 dark:border-white/5 my-auto">
        <button onClick={onLogin} className="mb-8 text-slate-400 flex items-center space-x-2 active:scale-95 transition-all hover:text-[#6D5BFF]">
          <ArrowLeft size={18} />
          <span className="font-bold text-xs uppercase tracking-widest">Login</span>
        </button>

        <div className="mb-8 flex flex-col items-center text-center">
          <Logo variant="icon" theme={settings.darkMode ? 'dark' : 'light'} className="mb-4" />
          <h2 className="text-2xl font-black text-[#2D2D2D] dark:text-white mb-2 uppercase tracking-tight">New Agent</h2>
          <p className="text-slate-400 font-medium text-sm">Join the elite network.</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-3">
          <InputField icon={<User size={18}/>} placeholder="Full Name" value={name} onChange={setName} />
          <InputField icon={<Mail size={18}/>} placeholder="Email" value={email} onChange={setEmail} type="email" />
          <InputField icon={<Lock size={18}/>} placeholder="Password" value={password} onChange={setPassword} type="password" />
          <InputField icon={<Lock size={18}/>} placeholder="Confirm" value={confirmPassword} onChange={setConfirmPassword} type="password" />

          {error && (
            <div className="flex items-center space-x-2 text-red-500 text-xs font-bold px-2 py-1 animate-in slide-in-from-top-2">
              <AlertCircle size={14} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-[#6D5BFF] to-[#FF4D6D] text-white rounded-xl font-black text-lg shadow-lg shadow-indigo-500/20 active:scale-[0.98] hover:brightness-110 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 mt-6"
          >
            {loading ? <Loader2 size={24} className="animate-spin" /> : <span>Sign Up</span>}
          </button>
        </form>
      </div>
    </div>
  );
};

const InputField: React.FC<{ icon: React.ReactNode, placeholder: string, value: string, onChange: (v: string) => void, type?: string }> = ({ icon, placeholder, value, onChange, type = "text" }) => (
  <div className="flex items-center space-x-3 p-4 bg-slate-50 dark:bg-[#121212]/50 border border-slate-100 dark:border-white/10 rounded-xl focus-within:ring-2 focus-within:ring-[#6D5BFF]/30 transition-all">
    <div className="text-slate-400">{icon}</div>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="bg-transparent border-none w-full font-bold focus:ring-0 text-slate-900 dark:text-white text-sm"
    />
  </div>
);

export default SignupPage;
