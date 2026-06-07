import { motion } from 'motion/react';
import { Waves, Radio, ArrowRight } from 'lucide-react';
import { Tab } from '../types';

interface DescentViewProps {
  onNavigate: (tab: Tab) => void;
}

export default function DescentView({ onNavigate }: DescentViewProps) {
  const engagements = [
    { name: 'SKY MATH PLATFORM', details: 'US-market education platform (2025)' },
    { name: 'ORDI AI', details: 'AI Order Assistant (2026)' },
    // { name: 'VOYAGER ENCRYPTION', details: 'Interface Security (2023)' }
  ];

  return (
    <div id="descent-view-root" className="relative w-full">
      {/* Hero Section: The Midnight Zone */}
      <section className="min-h-screen bg-[#000814] flex flex-col justify-center px-6 md:px-16 lg:px-32 pt-28 pb-20 relative overflow-hidden">
        {/* Subtle radial glow representing bioluminescence */}
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-950/20 rounded-full blur-[150px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#c1e8ff] font-mono text-xs tracking-[0.43em] mb-6 block uppercase font-semibold">
              SECTION 01 // PROFESSIONAL SUMMARY
            </span>
            <h1 className="text-white font-sans font-extrabold text-4xl md:text-7xl lg:text-8xl tracking-tighter leading-none mb-12 uppercase">
              QUOC <span className="text-[#adc8f3] glow-accent font-black">AN</span> <br /> TRAN
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            {/* <motion.div
              className="lg:col-span-6"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-[#6698b2] text-base md:text-lg leading-relaxed opacity-95">
                Welcome to my digital territory. As a Software Engineer specializing in backend architectures and advanced AI Agent technologies, I build robust, distributed systems that operate seamlessly under high-stakes environments—much like the powerful, silent currents running deep beneath the ocean.
              </p>
            </motion.div> */}

            {/* <motion.div 
              className="lg:col-span-5 flex justify-center relative group"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-blue-600/10 rounded-full blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative w-72 h-72 md:w-85 md:h-85 rounded-full overflow-hidden p-1.5 border border-white/10 bg-white/[0.02] backdrop-blur-md shadow-2xl">
                <img 
                  src="/path-to-your-avatar.jpg" // <-- Thay đường dẫn ảnh của bạn ở đây
                  alt="Quoc An Tran Chân Dung"
                  className="w-full h-full object-cover rounded-full filter grayscale contrast-125 brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />
              </div>
            </motion.div> */}

            {/* <motion.div
              className="lg:col-span-6 space-y-8"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="flex items-start gap-4 group">
                <div className="w-[6px] h-[6px] rounded-full bg-[#c1e8ff] mt-2.5 shadow-[0_0_10px_rgba(193,232,255,0.8)] group-hover:scale-150 transition-transform duration-300" />
                <p className="text-[#f9f9f9] text-sm md:text-base font-medium leading-relaxed">
                  Architecting high-performance backends, normalized schemas, and distributed caching layers.
                </p>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="w-[6px] h-[6px] rounded-full bg-[#c1e8ff] mt-2.5 shadow-[0_0_10px_rgba(193,232,255,0.8)] group-hover:scale-150 transition-transform duration-300" />
                <p className="text-[#f9f9f9] text-sm md:text-base font-medium leading-relaxed">
                  Engineering multi-step AI agent workflows driven by precise tool-calling and semantic vector retrieval.
                </p>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="w-[6px] h-[6px] rounded-full bg-[#c1e8ff] mt-2.5 shadow-[0_0_10px_rgba(193,232,255,0.8)] group-hover:scale-150 transition-transform duration-300" />
                <p className="text-[#f9f9f9] text-sm md:text-base font-medium leading-relaxed">
                  Containerizing complex tech stacks and deploying resilient node systems across secure cloud infrastructures.
                </p>
              </div>
            </motion.div> */}
            <motion.div
              className="lg:col-span-6 z-10"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-[#6698b2] text-base md:text-lg leading-relaxed opacity-95 font-sans">
                Welcome to my digital territory. As a Software Engineer specializing in backend architectures and advanced AI Agent technologies, I build robust, distributed systems that operate seamlessly under high-stakes environments—much like the powerful, silent currents running deep beneath the ocean.
              </p>
            </motion.div>

            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/3 w-[320px] h-[320px] md:w-[400px] md:h-[400px] 
                          pointer-events-auto 
                          opacity-20 
                          mix-blend-screen 
                          select-none 
                          hidden 
                          lg:block
                          group cursor-pointer
                          rounded-full border border-white/10 overflow-hidden bg-[#000814]/30 backdrop-blur-[1px] shadow-2xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 0.25, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.5 }}
            >
              {/* Quầng sáng sinh học bao quanh ảnh */}
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 to-transparent rounded-full blur-3xl pointer-events-none group-hover:from-cyan-500/30 transition-all duration-700" />
              {/* <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent rounded-full pointer-events-none group-hover:from-cyan-500/20 transition-all duration-700" /> */}
              <img
                src="/img/portrait2.png"
                alt="Quoc An Tran Portrait"
                // {/* 3. THÊM group-hover:grayscale-0 group-hover:brightness-110 ĐỂ ẢNH SÁNG LÊN VÀ HIỆN MÀU THỰC */}
                className="w-full h-full object-contain filter grayscale brightness-75 contrast-125 transition-all duration-700 pointer-events-none group-hover:grayscale-0 group-hover:brightness-110 group-hover:scale-[1.02]"
                // className="w-full h-full object-cover rounded-full filter grayscale brightness-75 contrast-125 transition-all duration-700 pointer-events-none group-hover:grayscale-0 group-hover:brightness-110 group-hover:scale-[1.05]"
              />
            </motion.div>

            <motion.div
              className="lg:col-span-6 space-y-8 z-10 bg-[#000814]/40 backdrop-blur-[2px] p-4 rounded-2xl"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="flex items-start gap-4 group/item">
                <div className="w-[6px] h-[6px] rounded-full bg-[#c1e8ff] mt-2.5 shadow-[0_0_10px_rgba(193,232,255,0.8)] group-hover/item:scale-150 transition-transform duration-300" />
                <p className="text-[#f9f9f9] text-sm md:text-base font-medium leading-relaxed">
                  Architecting high-performance backends, normalized schemas, and distributed caching layers.
                </p>
              </div>
              
              <div className="flex items-start gap-4 group/item">
                <div className="w-[6px] h-[6px] rounded-full bg-[#c1e8ff] mt-2.5 shadow-[0_0_10px_rgba(193,232,255,0.8)] group-hover/item:scale-150 transition-transform duration-300" />
                <p className="text-[#f9f9f9] text-sm md:text-base font-medium leading-relaxed">
                  Engineering multi-step AI agent workflows driven by precise tool-calling and semantic vector retrieval.
                </p>
              </div>
              
              <div className="flex items-start gap-4 group/item">
                <div className="w-[6px] h-[6px] rounded-full bg-[#c1e8ff] mt-2.5 shadow-[0_0_10px_rgba(193,232,255,0.8)] group-hover/item:scale-150 transition-transform duration-300" />
                <p className="text-[#f9f9f9] text-sm md:text-base font-medium leading-relaxed">
                  Containerizing complex tech stacks and deploying resilient node systems across secure cloud infrastructures.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll down indicator */}
        <div className="absolute bottom-10 right-8 md:right-16 flex flex-col items-center gap-4 pointer-events-none hidden md:flex">
          <span className="text-[#6698b2] text-[10px] tracking-widest uppercase [writing-mode:vertical-lr] font-semibold">
            SCROLL TO DESCEND
          </span>
          <div className="w-[1px] h-20 bg-gradient-to-b from-[#6698b2]/60 to-transparent" />
        </div>
      </section>

      {/* Studio Profile: Detailed text-heavy section */}
      <section className="bg-white text-[#1a1c1c] py-24 px-6 md:px-16 lg:px-32 border-t border-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <h2 id="studio-profile-heading" className="text-[#001631] font-sans font-extrabold text-4xl md:text-5xl tracking-tighter sticky top-32 leading-none uppercase">
              ENGINEER<br />PROFILE.
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-24">
            <div className="max-w-3xl">
              <h3 className="text-gray-400 font-bold text-xs tracking-[0.3em] uppercase mb-6">
                METHODOLOGY & PHILOSOPHY
              </h3>
              <p className="text-[#001631] text-xl md:text-2xl lg:text-3xl leading-snug font-light italic border-l-4 border-[#0c2b4e] pl-6 md:pl-8">
                &quot;I treat systemic complexity as a resource, not a barrier. Diving deep into the core infrastructure allows me to uncover the structural integrity necessary for sustainable product scaling.&quot;
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div id="fluid-systems-card" className="p-8 md:p-10 border border-gray-200 rounded-2xl hover:border-[#0c2b4e] transition-colors duration-500 group bg-gray-50/50">
                <div className="w-14 h-14 rounded-2xl bg-[#0c2b4e]/5 flex items-center justify-center text-[#001631] mb-6 group-hover:scale-110 group-hover:bg-[#0c2b4e] group-hover:text-white transition-all duration-300">
                  <Waves className="w-6 h-6" />
                </div>
                <h4 className="font-sans font-bold text-lg text-[#001631] mb-3">
                  Robust Architecture
                </h4>
                <p className="text-gray-650 text-sm leading-relaxed">
                  Designing highly normalized schemas and optimizing high-traffic endpoints via strategic Redis caching, Repository patterns, and clean database constraints.
                </p>
              </div>

              <div id="deep-discovery-card" className="p-8 md:p-10 border border-gray-200 rounded-2xl hover:border-[#0c2b4e] transition-colors duration-500 group bg-gray-50/50">
                <div className="w-14 h-14 rounded-2xl bg-[#0c2b4e]/5 flex items-center justify-center text-[#001631] mb-6 group-hover:scale-110 group-hover:bg-[#0c2b4e] group-hover:text-white transition-all duration-300">
                  <Radio className="w-6 h-6 animate-pulse" />
                </div>
                <h4 className="font-sans font-bold text-lg text-[#001631] mb-3">
                  Applied AI Systems
                </h4>
                <p className="text-gray-650 text-sm leading-relaxed">
                  Unlocking LLM capabilities using LangChain. Engineering multi-step autonomous workflows that process unstructured conversations into predictable.
                </p>
              </div>
            </div>

            {/* Experience Block */}
            <div className="space-y-8">
              <h3 className="text-gray-400 font-bold text-xs tracking-[0.3em] uppercase">
                SELECT ENGAGEMENTS
              </h3>
              <div className="border-t border-gray-200 divide-y divide-gray-200">
                {engagements.map((eng, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col md:flex-row justify-between items-start md:items-center py-6 hover:bg-gray-50 transition-all duration-300 group px-4 rounded-lg"
                  >
                    <span className="font-sans font-bold text-base md:text-lg text-[#001631] tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                      {eng.name}
                    </span>
                    <span className="text-[#43474e] font-serif text-sm italic mt-1 md:mt-0 opacity-80">
                      {eng.details}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Visual Break / CTA */}
      <section className="relative h-[550px] flex items-center justify-center overflow-hidden bg-black text-white">
        <img
          className="absolute inset-0 w-full h-full object-cover opacity-15 grayscale filter contrast-125"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUzgbmPKfivwb1iFFgckvdDZ4mWUPCJ1zUlVInJHQtsvKidAAWiltOaXsJHvzdCjxvmxMIVShS7FiZLyOoJHF9E8SHT2Snr9Yz1uLFk-CY_cmW3Y1rCAZ_TY6oTWnTp9NS0JoZEesxWj_3Gr1NugDhLs351pweiCBBHpdjL-Gd7Dq_Ltd7FR7nTGdnr2prR_7XQf4SD2FziFxP4Pbf0tk68yuGKC8gZyXYwCV0eypWYT2cRFvaDImd_g7uqJ72IKjxXZaSRtVejrGO"
          alt="Atmospheric deep sea background"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#000814] via-transparent to-[#000814]" />

        <div className="relative z-10 w-full max-w-xl mx-auto px-6 text-center">
          <div className="glass-card backdrop-blur-xl border border-white/10 p-10 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl" />
            <span className="text-xs font-semibold tracking-widest text-[#adc8f3] uppercase space-x-1 block mb-3">
              {/* PREPARE FOR COLLABORATION? */}
            </span>
            <h2 className="text-[#c1e8ff] font-sans font-extrabold text-2xl md:text-3xl tracking-tight mb-4 uppercase">
              READY FOR COLLABORATION?
            </h2>
            <p className="text-[#6698b2] text-sm md:text-base mb-8 max-w-sm mx-auto leading-relaxed">
              Actively seeking Intern/Fresher Backend or Full-Stack Engineer roles.
              <br/>
              Available for Build Modern Websites on request.
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 bg-[#0c2b4e] text-white hover:bg-white hover:text-[#001631] font-sans font-bold text-sm tracking-[0.1em] uppercase rounded-xl transition-all duration-300 flex items-center justify-center gap-2 mx-auto active:scale-95 shadow-lg group"
            >
              Begin Inquiry
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
