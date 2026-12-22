import React from 'react';

export function Logo({ light = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <a href="#home" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <div className={`${iconSize} rounded-xl bg-[#142B4A] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300 border border-white/10`}>
        <svg viewBox="0 0 64 64" fill="none" className="w-7 h-7" aria-hidden="true">
          <circle cx="32" cy="23" r="8.5" fill="#FFC857" />
          <path
            d="M32 9V12M19 14L21.2 16.2M45 14L42.8 16.2M14 23H17M47 23H50"
            stroke="#FFC857"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M14 33C20 30 27 31 32 35C37 31 44 30 50 33V48C44 45 37 46 32 50C27 46 20 45 14 48V33Z"
            fill="#FFF9EF"
            stroke="#2878D0"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M32 35V50" stroke="#2878D0" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading font-bold tracking-tight ${textSize} ${
            light ? 'text-white' : 'text-[#142B4A]'
          }`}
        >
          Kitaab<span className="text-[#2878D0]">Se</span>
          <span className="text-[#FFC857]">Kal</span>
        </span>
        <span
          className={`text-[10px] font-medium tracking-wider uppercase mt-0.5 ${
            light ? 'text-white/70' : 'text-[#202B3C]/65'
          }`}
        >
          InAmigos Foundation
        </span>
      </div>
    </a>
  );
}
