"use client";

import React from 'react';
import { ShieldCheck, Terminal, Languages, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavbarProps {
  language: 'en' | 'te';
  setLanguage: (lang: 'en' | 'te') => void;
}

const Navbar: React.FC<NavbarProps> = ({ language, setLanguage }) => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center w-full px-12 pt-10 pointer-events-none"
    >
      <div className="w-full flex items-center justify-between pointer-events-auto">
        <div className="flex items-center gap-4 group cursor-default">
          <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center transition-all group-hover:scale-110 shadow-lg shadow-indigo-500/20 group-hover:shadow-cyan-500/40 rounded-none">
            <ShieldCheck size={20} className="text-white fill-white/10" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-space font-black tracking-tighter text-white leading-tight">VERISAFE <span className="text-cyan-400">AI</span></span>
            <span className="text-[8px] font-black uppercase tracking-[0.4em] text-zinc-500">Secure Truth Network</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center bg-white/5 border border-white/5 rounded-none">
            <button 
              onClick={() => setLanguage('en')}
              className={`px-5 py-1.5 text-[10px] font-black uppercase tracking-widest transition-all rounded-none ${language === 'en' ? 'bg-indigo-600 text-white shadow-xl' : 'text-zinc-500 hover:text-white'}`}
            >
              English
            </button>
            <button 
              onClick={() => setLanguage('te')}
              className={`px-5 py-1.5 text-[10px] font-black uppercase tracking-widest transition-all rounded-none ${language === 'te' ? 'bg-indigo-600 text-white shadow-xl' : 'text-zinc-500 hover:text-white'}`}
            >
               తెలుగు
            </button>
          </div>
          
          <div className="h-6 w-[1px] bg-white/10 mx-2" />
          
          <button className="flex items-center gap-3 px-5 py-2.5 bg-white/5 border border-white/5 hover:bg-cyan-500/10 hover:border-cyan-300 transition-all group rounded-none">
            <Zap size={14} className="text-cyan-400 group-hover:animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 group-hover:text-white">Access API</span>
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
