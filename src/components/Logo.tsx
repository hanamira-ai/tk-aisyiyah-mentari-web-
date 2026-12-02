/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  hideText?: boolean;
  lightText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ 
  className = '', 
  iconOnly = false, 
  hideText = false,
  lightText = false
}) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Icon: Open Book with Starburst/Sparkle rays */}
      <div className={`relative flex items-center justify-center w-10 h-10 rounded-xl shrink-0 transition-all duration-500 ${
        lightText 
          ? 'bg-white text-primary shadow-[0_0_12px_rgba(255,255,255,0.4)] ring-2 ring-white/20' 
          : 'bg-primary-soft text-primary'
      }`}>
        {/* Subtle background glow */}
        <div className={`absolute inset-0 rounded-xl blur-xs transition-opacity duration-500 ${
          lightText ? 'bg-white/20 opacity-100' : 'bg-primary/10'
        }`}></div>
        
        {/* Rays of Light (Pancaran Sinar Tipis Minimalis) */}
        <svg
          className={`absolute w-12 h-12 animate-pulse-slow transition-colors duration-500 ${
            lightText ? 'text-accent-gold' : 'text-primary'
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        >
          {/* 8 rays */}
          <line x1="12" y1="2" x2="12" y2="5" />
          <line x1="12" y1="19" x2="12" y2="22" />
          <line x1="2" y1="12" x2="5" y2="12" />
          <line x1="19" y1="12" x2="22" y2="12" />
          <line x1="4.93" y1="4.93" x2="7.05" y2="7.05" />
          <line x1="16.95" y1="16.95" x2="19.07" y2="19.07" />
          <line x1="4.93" y1="19.07" x2="7.05" y2="16.95" />
          <line x1="16.95" y1="4.93" x2="19.07" y2="7.05" />
        </svg>

        {/* The Open Book */}
        <svg
          className={`relative w-5 h-5 z-10 transition-colors duration-500 ${
            lightText ? 'text-primary' : 'text-primary-dark'
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      </div>

      {!iconOnly && (
        <div className={`flex flex-col transition-all duration-500 ease-in-out origin-left ${
          hideText 
            ? 'opacity-0 max-w-0 -translate-x-4 pointer-events-none overflow-hidden' 
            : 'opacity-100 max-w-[200px] translate-x-0'
        }`}>
          <div className={`font-display font-black text-lg tracking-tight leading-none transition-colors duration-500 ${
            lightText 
              ? 'text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]' 
              : 'text-primary-dark'
          }`}>
            TK AISYIYAH
          </div>
          <div className={`font-sans font-bold text-[10px] tracking-wider uppercase leading-tight transition-colors duration-500 ${
            lightText 
              ? 'text-accent-gold drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)] font-extrabold' 
              : 'text-secondary-green'
          }`}>
            Mentari Berkemajuan
          </div>
        </div>
      )}
    </div>
  );
};
