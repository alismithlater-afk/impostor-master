
import React from 'react';

interface LogoProps {
  variant?: 'icon' | 'full';
  className?: string;
  theme?: 'light' | 'dark';
}

const Logo: React.FC<LogoProps> = ({ variant = 'full', className = '', theme = 'light' }) => {
  const isDark = theme === 'dark';

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <svg viewBox="0 0 100 100" className="w-12 h-12 drop-shadow-sm">
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        {/* Phone Frame */}
        <path
          d="M30 15C30 12.2386 32.2386 10 35 10H65C67.7614 10 70 12.2386 70 15V85C70 87.7614 67.7614 90 65 90H35C32.2386 90 30 87.7614 30 85V15Z"
          stroke="url(#logoGradient)"
          strokeWidth="6"
          fill="none"
        />
        {/* Phone Notch */}
        <rect x="45" y="16" width="10" height="3" rx="1.5" fill="url(#logoGradient)" />
        {/* Home Button */}
        <rect x="44" y="80" width="12" height="3" rx="1.5" fill="url(#logoGradient)" />

        {/* Mask Overlay */}
        <path
          d="M45 40C45 40 50 35 65 35C80 35 85 45 85 55C85 65 75 70 65 70C55 70 50 65 50 65C50 65 45 70 35 70C25 70 15 65 15 55C15 45 20 35 35 35C50 35 55 40 55 40"
          fill="url(#logoGradient)"
          className="animate-pulse"
        />
        <circle cx="35" cy="55" r="5" fill={isDark ? "#111827" : "#FFFFFF"} />
        <circle cx="65" cy="55" r="5" fill={isDark ? "#111827" : "#FFFFFF"} />
      </svg>

      {variant === 'full' && (
        <h1 className="text-3xl font-bold tracking-tight">
          <span className={isDark ? 'text-white' : 'text-slate-900'}>Impostor</span>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-cyan-400 ml-1">Pass</span>
        </h1>
      )}
    </div>
  );
};

export default Logo;
