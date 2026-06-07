"use client";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Anchor } from 'lucide-react';

import { Tab } from './types';
import AcousticSeaBackground from './components/AcousticSeaBackground';
import DescentView from './components/DescentView';
import CurrentsView from './components/CurrentsView';
import ExpeditionsView from './components/ExpeditionsView';
import ContactView from './components/ContactView';

import Header from './components/Header';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [isScrolled, setIsScrolled] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    // Smooth scroll straight to the tab top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Toast feedback
    setNotification(`Submerging to ${tab.toUpperCase()} level...`);
    setTimeout(() => {
      setNotification(null);
    }, 2500);
  };

  return (
    <div className="relative min-h-screen bg-[#001631] text-white selection:bg-[#c1e8ff] selection:text-[#001c3a] flex flex-col justify-between">
      {/* Dynamic ambient background simulation of marine particles */}
      <AcousticSeaBackground />

      <Header 
        activeTab={activeTab} 
        isScrolled={isScrolled} 
        onTabChange={handleTabChange} 
      />

      {/* Switch transitions of active tabs */}
      <div className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="w-full"
          >
            {activeTab === 'overview' && <DescentView onNavigate={handleTabChange} />}
            {activeTab === 'core-stacks' && <CurrentsView />}
            {activeTab === 'projects' && <ExpeditionsView onNavigate={handleTabChange} />}
            {activeTab === 'contact' && <ContactView />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Global Marine Telemetry Toast notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-8 left-1/2 z-50 bg-[#000c14]/90 backdrop-blur-xl border border-[#9bcde9]/20 px-5 py-3 rounded-2xl text-xs font-mono text-[#c1e8ff] shadow-2xl flex items-center gap-3"
          >
            <Anchor className="w-4 h-4 text-[#9bcde9] animate-spin" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
