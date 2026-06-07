"use client";

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Mail, ArrowRight, Radio, CheckCircle2 } from 'lucide-react';
import nodemailer from 'nodemailer'; 
import { NextResponse } from 'next/server';

export default function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [objective, setObjective] = useState('');
  const [message, setMessage] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !objective || !message) {
      alert('Please fill out all required fields before initiating the signal connection.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Gọi API Route thật bằng phương thức POST
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, objective, message }),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        // Reset form states
        setName('');
        setEmail('');
        setObjective('');
        setMessage('');
      } else {
        const data = await response.json();
        alert(data.error || 'Transmission failed.');
      }
    } catch (error) {
      console.error(error);
      alert('An unexpected error occurred during telemetry relay.');
    } finally {
      setIsSubmitting(false);
    }
    
    // Simulate marine telemetry relay transmission
    // setTimeout(() => {
    //   setIsSubmitting(false);
    //   setSubmitSuccess(true);
    //   // Reset form states
    //   setName('');
    //   setEmail('');
    //   setObjective('');
    //   setMessage('');
    // }, 1800);
  };

  return (
    <div id="contact-view-root" className="relative w-full overflow-hidden">
      <main className="relative min-h-screen abyss-gradient flex flex-col justify-center items-center px-6 md:px-12 lg:px-24 pt-32 pb-24">
        
        {/* Deep sea floor atmospheric visual overlay */}
        <div className="absolute bottom-0 left-0 w-full h-[50%] pointer-events-none opacity-20 filter saturate-50 select-none">
          <img
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqFFqx0XBIKYTLBBKk53Ei7ULxKWSvEbsVqhOE_2NIJG3FEkDLuxUSSpjE19jNJhJMm7pDb_-ibEyE6-iTYmNWv-pQpSYCJmiDGEjflh3dcKbQmByyGQUirUtg8owaLpzzJ-MinrspGqZrvheOLnj_U1NWn1DRZwFF_jYWVt4QjjGKZclf_WCjte0HpKa6H33Ss1y9V4DYzIAUDzK_g_yF2qB9jcwyEtaHU4c5jPxdGUNS6COcQo1SXkEZVNXGsML8aag3Drv2fC5H"
            alt="Vast underwater obsidian abyss floor"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000c14] via-transparent to-transparent" />
        </div>

        {/* Ambient Depth Particles & Glows */}
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-cyan-950/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-950/20 rounded-full blur-[120px] pointer-events-none" />

        <section className="relative z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Cinematic Branding & Coordinates */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col justify-center text-left">
            <span className="text-[#6698b2] tracking-[0.4em] text-xs font-bold mb-6 uppercase block font-mono">
              // ESTABLISHED IN THE DEPTHS
            </span>
            <h1 className="text-4xl md:text-6xl xl:text-7xl font-sans font-black text-white leading-tight mb-8 uppercase">
              Connect with the <br />
              <span className="text-[#9bcde9] glow-accent italic font-serif lowercase drop-shadow-md">Deep Intelligence.</span>
            </h1>
            <p className="text-[#6698b2] text-sm md:text-base leading-relaxed mb-12 max-w-lg font-sans">
              Submerge your vision into my professional ecosystem. Let&apos;s build highly reliable software backend systems and automated AI components together[cite: 8].
            </p>

            {/* Real Base Info metrics matching your profile */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 group cursor-default w-fit">
                <div className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-[#9bcde9] transition-all duration-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-[#6698b2] uppercase tracking-[0.2em] font-bold">Base Location</p>
                  <p className="text-white font-semibold text-sm">Ho Chi Minh City, Vietnam</p>
                </div>
              </div>

              <a
                href="mailto:tquocan04@gmail.com"
                className="flex items-center gap-4 group w-fit"
              >
                <div className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-[#9bcde9] group-hover:bg-[#c1e8ff] group-hover:text-[#001c3a] transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-[#6698b2] uppercase tracking-[0.2em] font-bold">Direct Signal</p>
                  <p className="text-white font-semibold text-sm group-hover:text-[#9bcde9] transition-colors">tquocan04@gmail.com</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Side: Minimalist Glassmorphism Form */}
          <div className="lg:col-span-12 xl:col-span-7">
            <div className="glass-card rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden backdrop-blur-2xl border border-white/10 [box-shadow:0_25px_50px_-12px_rgba(0,12,20,0.5)] bg-white/[0.01]">
              <div className="absolute top-0 right-0 w-44 h-44 bg-[#adc8f3]/5 rounded-full blur-3xl pointer-events-none" />
              
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-[#6698b2] uppercase ml-1 font-mono">
                      Identity
                    </label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/20 hover:border-white/20 focus:ring-2 focus:ring-[#9bcde9]/30 focus:border-[#9bcde9] focus:bg-white/10 outline-none transition-all duration-300 font-sans text-sm"
                      placeholder="Full Name"
                      type="text"
                      required
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-[#6698b2] uppercase ml-1 font-mono">
                      Frequency
                    </label>
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/20 hover:border-white/20 focus:ring-2 focus:ring-[#9bcde9]/30 focus:border-[#9bcde9] focus:bg-white/10 outline-none transition-all duration-300 font-sans text-sm"
                      placeholder="Email Address"
                      type="email"
                      required
                    />
                  </div>
                </div>

                {/* Objective Select field with actual realistic roles */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest text-[#6698b2] uppercase ml-1 font-mono">
                    Mission Objective
                  </label>
                  <div className="relative">
                    <select
                      value={objective}
                      onChange={(e) => setObjective(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:ring-2 focus:ring-[#9bcde9]/30 focus:border-[#9bcde9] focus:bg-white/10 outline-none transition-all duration-300 appearance-none font-sans text-sm cursor-pointer"
                      required
                    >
                      <option className="bg-[#001823] text-white/50" value="" disabled>Select Objective</option>
                      <option className="bg-[#001823] text-white" value="Full-Time Role">Full-Time Engineering Role</option>
                      <option className="bg-[#001823] text-white" value="Freelance Project">Custom Website / Freelance Project</option>
                      <option className="bg-[#001823] text-white" value="Technical Consultation">Technical Consultation</option>
                    </select>
                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-[#6698b2]">
                      <ArrowRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest text-[#6698b2] uppercase ml-1 font-mono">
                    The Message
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/20 hover:border-white/20 focus:ring-2 focus:ring-[#9bcde9]/30 focus:border-[#9bcde9] focus:bg-white/10 outline-none transition-all duration-300 resize-none font-sans text-sm"
                    placeholder="Briefly describe your project requirements or open roles..."
                    rows={4}
                    required
                  />
                </div>

                {/* Submit trigger button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-3 bg-[#c1e8ff] hover:bg-white text-[#001631] font-sans font-bold py-5 rounded-2xl overflow-hidden transition-all duration-300 active:scale-[0.98] cursor-pointer disabled:opacity-50 shadow-lg"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <Radio className="w-5 h-5 animate-spin" />
                        <span className="uppercase tracking-[0.2em] text-xs">SIGNALING RELAY STATION...</span>
                      </div>
                    ) : (
                      <>
                        <span className="uppercase tracking-[0.2em] text-sm">Initiate Connection</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Bottom Telemetry Metrics Sheet */}
              <div className="mt-8 flex justify-end items-center bg-white/5 border border-white/5 p-4 rounded-xl relative z-10">
                <div className="text-right">
                  <p className="text-[10px] text-[#6698b2] uppercase tracking-widest mb-1 font-bold font-mono">// RESPONSE LATENCY</p>
                  <p className="text-[#9bcde9] font-bold font-sans text-sm italic leading-none">
                    ~ 24 Hours
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      {/* Connection relay transmission confirmation success overlay */}
      <AnimatePresence>
        {submitSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSubmitSuccess(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
            />
            
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="glass-card backdrop-blur-2xl border border-emerald-500/20 bg-[#001823] text-center p-8 md:p-12 rounded-3xl max-w-md w-full relative z-10 shadow-2xl space-y-6"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-white text-xl font-bold tracking-tight uppercase">
                  TRANSMISSION COMMITTED
                </h3>
                <p className="text-[#6698b2] text-sm leading-relaxed font-sans">
                  Your signal has successfully penetrated the surface layer and entered the network relay. I will retrieve it with absolute clarity within 24 Nautical Hours.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-left font-mono text-[10px] text-[#9bcde9] space-y-1">
                <p><span className="text-gray-500 font-sans">RECIPIENT:</span> QUOC_AN_TRAN // CODES_ROOM_1</p>
                <p><span className="text-gray-500 font-sans">SIGNAL_DENSE:</span> OK_99.8%</p>
                <p><span className="text-gray-500 font-sans">TICK:</span> {new Date().toISOString()}</p>
              </div>

              <button
                onClick={() => setSubmitSuccess(false)}
                className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-white font-sans font-bold text-xs uppercase tracking-widest rounded-xl transition-all duration-300 cursor-pointer active:scale-95 shadow-md"
              >
                Acknowledge Signal
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}