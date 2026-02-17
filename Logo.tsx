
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
      <svg viewBox="0 0 100 100" className="w-12 h-12 drop-shadow-md transition-transform hover:scale-110 duration-300">
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6D5BFF" />
            <stop offset="100%" stopColor="#FF4D6D" />
          </linearGradient>
        </defs>
        {/* Modern Minimal Phone Frame */}
        <rect 
          x="25" y="10" width="50" height="80" rx="12" 
          stroke="url(#logoGradient)" 
          strokeWidth="4" 
          fill="none" 
        />
        {/* Dynamic Mask Overlay */}
        <path 
          d="M35 45C35 45 40 40 50 40C60 40 65 45 65 45M35 55C35 55 40 60 50 60C60 60 65 55 65 55" 
          stroke="url(#logoGradient)" 
          strokeWidth="6" 
          strokeLinecap="round"
          fill="none"
          className="animate-pulse"
        />
        <circle cx="42" cy="50" r="3" fill="url(#logoGradient)" />
        <circle cx="58" cy="50" r="3" fill="url(#logoGradient)" />
      </svg>
      
      {variant === 'full' && (
        <h1 className="text-2xl font-extrabold tracking-tight">
          <span className={isDark ? 'text-white' : 'text-[#2D2D2D]'}>Impostor</span>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6D5BFF] to-[#FF4D6D] ml-1">Master</span>
        </h1>
      )}
    </div>
  );
};

export default Logo;
