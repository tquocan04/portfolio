"use client";

import { motion } from 'motion/react';
import { Tab } from '../types';

interface HeaderProps {
  activeTab: Tab;
  isScrolled: boolean;
  onTabChange: (tab: Tab) => void;
}

export default function Header({ activeTab, isScrolled, onTabChange }: HeaderProps) {
  return (
    <header
      id="abyssal-main-header"
      className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-6 max-w-full transition-all duration-500 ${
        isScrolled
          ? 'bg-[#000c14]/85 backdrop-blur-md shadow-lg border-b border-white/5 py-4'
          : 'bg-gradient-to-b from-[#000c14]/40 to-transparent backdrop-blur-[2px]'
      }`}
    >
      {/* Logo */}
      <div
        onClick={() => onTabChange('core-stacks')}
        className="text-white font-sans font-black text-xl md:text-2xl tracking-tighter hover:text-[#9bcde9] transition-colors cursor-pointer select-none"
      >
        TQA
      </div>

      {/* Navigation */}
      <nav className="hidden md:flex items-center gap-8 lg:gap-11">
        {(['overview', 'core-stacks', 'projects', 'contact'] as Tab[]).map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`font-sans font-bold text-sm tracking-wide capitalize relative py-1 hover:text-white transition-colors outline-none cursor-pointer ${
                isActive ? 'text-white' : 'text-gray-400'
              }`}
            >
              {tab}
              {isActive && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#9bcde9] shadow-[0_0_8px_rgba(155,205,233,0.8)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Header CTA action button */}
      <button
        onClick={() => onTabChange('contact')}
        className="bg-white/10 hover:bg-white text-white hover:text-[#001c3a] px-6 py-2.5 rounded-full font-sans font-bold text-xs tracking-wider uppercase transition-all duration-300 active:scale-95 shadow-lg max-w-[120px] select-none text-center"
      >
        Hire
      </button>
    </header>
  );
}