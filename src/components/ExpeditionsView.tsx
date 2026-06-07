"use client";

import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ShieldCheck, Waves, Globe, BookOpen, Info, Trophy } from 'lucide-react';
import { Tab } from '../types';

interface ExpeditionsViewProps {
  onNavigate: (tab: Tab) => void;
}

export default function ExpeditionsView({ onNavigate }: ExpeditionsViewProps) {
  const [activeDossier, setActiveDossier] = useState(false);
  const [featureDetail, setFeatureDetail] = useState<string | null>(null);

  const images = [
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpcf3W_ny7UT6TNNn2w9puk0RryjGjGFg9rjH0Lzn9K7le6NBE8Slp7WFJJmyMP0T4Y-KQADW8XDbee3eqM7f0Yljj7Z5gYjAeyEqPOZbWF-pEuLPwk0DfDaM9n7S-IPlmtV0b0TBTI_7X7QRuskMzJjPrfIxxtiTuBE51LFymZnEbMGXWOGyV8EFq0mQUMhOTwn5dg4-frwECSlqPF5ECv0nyPAGGVEdYzyNB8DSepudbLGe0y_yTXf4O3yMz7DoUQV6RvMg9RfpG',
      alt: 'Deep sea crystalline structures refracting bioluminescent teal light'
    },
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYHuVyWFPtbjogvRxp7dyiVk37W0tbKkJZ0kDxvjYhcMCOf123B3ZTxhsEwAOGFzr_IKiYU7tkqj-6_KZX2tKeonD29lV_WemXpPi1KnjV2KH3lFQeVFiSuKaPTdB36hMc-ZKvU1CEGWUXT3qGBFnIvZR8ku1b3lDDJYlCOojeidRAydx-ww9HV9iIgYA1Drrhy-emcEecW8KoSd1WBymhZ52eNvNCtru6iTWLNWn-bnYAd1SEaTSgakqJV0TrGYxgejjS8d3cNCKr',
      alt: 'Abstract representations of deep ocean currents using dark navy ribbons'
    },
    {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6AylJSK5WrKxXoVelTIzJ9v9O5ZUhtjmtn_hecaaoD8ioCjqA4KE57DE-AnyI7CnnNGFLMamktSghnQHSaH-RK6DH8zLXzL2SHBwAvhfj7Cc-4EZx9y6fjyWdJQN8nB3b1EzWpNU5mq01g-VtSedIBCKksX3RjcrmOmZOK4A7944BuPUpy56zCInMLHcFWSR2xtwEVyEgiGwsqR7NhoZqcXTyHbqUJg3b0Dk3L02cGl0Ml5xxvY5z_gyZuwcEPAWGjmS59BFckQQX',
      alt: 'Vast serene ocean horizon at dawn representing enterprise visual core'
    }
  ];

  return (
    <div id="expeditions-view-root" className="relative w-full overflow-hidden">
      {/* Hero Section: The Surface */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-44 px-6 md:px-12">
        {/* Deep Teal-Blue Gradient Background */}
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#d4e3ff] via-[#adc8f3] to-[#0c2b4e]" />
        
        {/* Subtle Animated Atmospheric Elements */}
        <div className="absolute inset-0 z-0 opacity-35 pointer-events-none">
          <div className="absolute top-[15%] left-[10%] w-[400px] h-[400px] bg-sky-200/40 blur-[130px] rounded-full animate-pulse" />
          <div className="absolute bottom-[25%] right-[10%] w-96 h-96 bg-blue-300/30 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        {/* Outer content container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-2 px-5 py-2 rounded-full glass-card border-blue-400/20 text-[#0c2b4e] font-sans font-bold text-xs tracking-wider uppercase bg-white/20"
          >
            <span>Tracked Expeditions</span>
            <span className="w-1.5 h-1.5 bg-[#001631] rounded-full animate-ping" />
          </motion.div>

          {/* Dynamic Interactive Heading */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="font-sans font-black text-5xl md:text-8xl lg:text-9xl text-[#0c2b4e] tracking-tight leading-[0.85] mb-12 select-none uppercase"
          >
            WORK & <br /> PROJECTS
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-2xl font-sans text-base md:text-xl text-[#0c2b4e]/85 leading-relaxed mb-16 px-4 font-medium"
          >
            A comprehensive record of deployed production web environments, scientific research awards, and engineered software solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <button
              onClick={() => onNavigate('overview')}
              className="bioluminescent-glow bg-[#001631] text-white hover:bg-white hover:text-[#001631] font-sans font-extrabold text-sm tracking-[0.15em] uppercase px-10 py-5 rounded-xl transition-all duration-300 flex items-center gap-2 active:scale-95 shadow-2xl cursor-pointer"
            >
              Return to Profile
              <ArrowDown className="w-4 h-4 text-[#9bcde9] rotate-180" />
            </button>
            
            <button
              onClick={() => setActiveDossier(!activeDossier)}
              className="px-10 py-5 text-[#001631] font-sans font-bold text-sm tracking-[0.12em] uppercase hover:underline underline-offset-8 transition-all active:scale-95 cursor-pointer"
            >
              {activeDossier ? 'Hide Academic Dossier' : 'View Academic Dossier'}
            </button>
          </motion.div>
        </div>

        {/* Aesthetic Imagery Elements Grid */}
        <div className="absolute bottom-10 left-0 w-full px-8 md:px-16 z-10 hidden lg:block">
          <div className="grid grid-cols-4 gap-6 h-40 max-w-7xl mx-auto opacity-90 hover:opacity-100 transition-opacity duration-500">
            <div className="rounded-2xl overflow-hidden glass-card p-1 bg-white/10 border-white/20 relative group">
              <img
                className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                src={images[0].url}
                alt={images[0].alt}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="rounded-2xl overflow-hidden glass-card p-1 bg-white/10 border-white/20 relative group">
              <img
                className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                src={images[1].url}
                alt={images[1].alt}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="col-span-2 rounded-2xl overflow-hidden glass-card p-1 bg-white/10 border-white/20 relative group">
              <img
                className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                src={images[2].url}
                alt={images[2].alt}
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Dossier Details Block: Academic & Credentials */}
      {activeDossier && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.5 }}
          className="bg-[#001631] text-white py-16 px-6 md:px-16 border-t border-b border-white/5"
        >
          <div className="max-w-4xl mx-auto space-y-8">
            <h3 className="text-[#9bcde9] font-mono text-xs tracking-widest uppercase flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> ACADEMIC CREDENTIALS & FOUNDATION
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-gray-300">
              <div className="space-y-4 font-sans">
                <p className="text-white font-bold text-base">
                  Ho Chi Minh City University of Education (HCMUE)
                </p>
                <p className="text-xs text-[#9bcde9] font-mono uppercase tracking-wider">
                  Bachelor of Engineering in Software Engineering // Sep 2022 - Present
                </p>
                <p className="leading-relaxed">
                  Completed all rigorous engineering coursework with a cumulative GPA of <span className="text-white font-bold">3.43 / 4.00</span>. Deeply focused on Data Structures & Algorithms, Database Systems, Software Architecture, and Object-Oriented Programming.
                </p>
              </div>
              <div className="space-y-4 font-sans">
                <p className="font-bold text-white uppercase tracking-wider text-xs flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-400" /> RECOGNITIONS & DECORATIONS
                </p>
                <ul className="space-y-3 text-gray-300 text-xs">
                  <li className="border-l-2 border-amber-400 pl-3">
                    <strong className="text-white block">3rd Prize — National Scientific Research Competition</strong>
                    Issued by the Ministry of Education & Training, Vietnam (2025).
                  </li>
                  <li className="border-l-2 border-slate-400 pl-3">
                    <strong className="text-white block">2nd Runner-up — Bosch Coderace</strong>
                    Beyond the Horizon Hackathon Arena (2024).
                  </li>
                  <li className="border-l-2 border-cyan-400 pl-3">
                    <strong className="text-white block">Peer-Reviewed Publication</strong>
                    Asian Journal of Research in Computer Science // DOI: 10.9734/ajrcos/2025/v18i5650.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Feature Bento Grid: Core Professional Deployments */}
      <section className="bg-white text-[#1a1c1c] py-32 px-6 md:px-16 relative z-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Project 1: ORDI AI */}
            <div
              onClick={() => setFeatureDetail(featureDetail === 'ordiai' ? null : 'ordiai')}
              className="md:col-span-2 group relative overflow-hidden rounded-3xl bg-gray-50 p-10 md:p-14 border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:border-gray-300 cursor-pointer"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="w-16 h-16 rounded-2xl bg-[#0c2b4e]/10 text-[#0c2b4e] flex items-center justify-center font-mono font-black text-xl">
                  AI
                </div>
                <Info className="w-5 h-5 text-gray-400 group-hover:text-[#0c2b4e] transition-colors" />
              </div>
              <span className="text-xs font-mono text-gray-400 tracking-wider block mb-2 uppercase">ORDI AI // AI AGENT DEVELOPER (FREELANCE)</span>
              <h3 className="text-2xl md:text-3xl font-sans font-bold text-[#0c2b4e] mb-4">
                Automated Restaurant Orchestration
              </h3>
              <p className="text-gray-600 max-w-xl font-sans text-base leading-relaxed">
                Architected multi-step AI agent workflows with LangChain tool-calling, automating end-to-end customer actions from semantic menu retrieval to order placements.
              </p>
              
              {featureDetail === 'ordiai' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-5 rounded-xl bg-[#0c2b4e]/5 text-sm text-[#0c2b4e] font-mono space-y-2"
                >
                  <p>Implemented vector embedding pipelines with PGVector for high-relevance search.</p>
                  <p>Designed structured JSON response schemas ensuring highly deterministic agent behavior.</p>
                  <p>Containerized and deployed full stack with Docker and Nginx on production VPS environments.</p>
                </motion.div>
              )}
            </div>

            {/* Project 2: Sky Math */}
            <div
              onClick={() => setFeatureDetail(featureDetail === 'skymath' ? null : 'skymath')}
              className="group flex flex-col justify-between rounded-3xl border border-gray-200 p-8 md:p-10 hover:bg-[#0c2b4e] hover:text-white transition-all duration-500 cursor-pointer bg-white"
            >
              <div className="flex justify-between items-start mb-8">
                <Waves className="w-8 h-8 text-[#0c2b4e] group-hover:text-white transition-colors" />
                <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400 group-hover:text-sky-200">
                  SOLE BACKEND
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-gray-400 group-hover:text-sky-200 block mb-1">SKY MATH PLATFORM (FREELANCE)</span>
                <h4 className="text-xl font-sans font-extrabold mb-3 group-hover:text-white text-[#0c2b4e]">Sky Math Education</h4>
                <p className="text-sm text-gray-600 group-hover:text-gray-200 leading-relaxed font-sans">
                  Owned backend architecture and API delivery timeline end-to-end for a US-market education platform.
                </p>
                {featureDetail === 'skymath' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs mt-4 font-mono space-y-1 text-gray-500 group-hover:text-sky-100"
                  >
                    <p>Normalized SQL Server schemas.</p>
                    <p>Integrated dual JWT + Google OAuth.</p>
                    <p>Accelerated load times via Redis.</p>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Project 3: SmartNOC 2.0 (HPT) */}
            <div
              onClick={() => setFeatureDetail(featureDetail === 'hpt' ? null : 'hpt')}
              className="group flex flex-col justify-between rounded-3xl bg-[#000c14] p-8 md:p-10 text-white transition-all duration-500 hover:scale-[1.02] cursor-pointer"
            >
              <div className="flex justify-between items-start mb-8">
                <ShieldCheck className="w-8 h-8 text-[#9bcde9]" />
                <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400">
                  HPT INTERNSHIP
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-gray-500 block mb-1">SMARTNOC 2.0</span>
                <h4 className="text-xl font-sans font-extrabold mb-3 text-white">SmartNOC</h4>
                <p className="text-sm text-gray-300 leading-relaxed font-sans">
                  Designed and documented complex RESTful APIs for automated infrastructure configuration workflows.
                </p>
                {featureDetail === 'hpt' && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs mt-4 text-emerald-400 font-mono"
                  >
                    Implemented secure version-controlled configuration tracking and automated rollbacks via integrated Git workflows.
                  </motion.p>
                )}
              </div>
            </div>

            {/* Project 4: Scientific Research (Nutrition App) */}
            <div
              onClick={() => setFeatureDetail(featureDetail === 'research' ? null : 'research')}
              className="md:col-span-2 group relative overflow-hidden rounded-3xl bg-[#e3f2fd] p-10 md:p-14 transition-all duration-500 hover:shadow-2xl cursor-pointer"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="w-16 h-16 rounded-2xl bg-white/80 text-[#0c2b4e] flex items-center justify-center shadow-sm">
                  <Globe className="w-8 h-8" />
                </div>
                <span className="text-xs font-mono text-[#0c2b4e]/70 font-bold uppercase tracking-wider">// MINISTERIAL AWARD WINNER</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-sans font-bold text-[#0c2b4e] mb-4">
                Nutrition App & Publication
              </h3>
              <p className="text-gray-700 max-w-xl font-sans text-base leading-relaxed">
                Engineered an AI-powered fitness engine from scratch, integrating Google Gemini APIs to convert food properties into semantic vectors for k-NN search inside Elasticsearch.
              </p>
              {featureDetail === 'research' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 rounded-xl bg-[#0c2b4e] text-sm text-white font-mono space-y-1.5"
                >
                  <p>Automated routine summary report distribution via Hangfire background jobs.</p>
                  <p>Coordinated clean contract definitions with frontend native application teams.</p>
                  <p>Results published in the Asian Journal of Research in Computer Science (2025).</p>
                </motion.div>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}