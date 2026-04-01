"use client";

import React from 'react';
import { ShieldCheck, ShieldAlert, ShieldQuestion, ArrowRight, Info, Fingerprint, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface ResultViewProps {
  result: 'Real' | 'Fake' | 'Uncertain';
  confidence: number;
  reasoning: string;
  language: 'en' | 'te';
}

const ConfidenceGauge: React.FC<{ value: number; color: string }> = ({ value, color }) => {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center w-32 h-32">
      <svg className="w-full h-full transform -rotate-90">
        <circle
          className="text-white/5"
          strokeWidth="6"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="64"
          cy="64"
        />
        <motion.circle
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          strokeWidth="6"
          strokeDasharray={circumference}
          strokeLinecap="square"
          stroke={color}
          fill="transparent"
          r={radius}
          cx="64"
          cy="64"
          style={{ filter: `drop-shadow(0 0 10px ${color}80)` }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-black text-white font-space tracking-tighter">{Math.round(value)}%</span>
        <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">Score</span>
      </div>
    </div>
  );
};

const ResultView: React.FC<ResultViewProps> = ({ result, confidence, reasoning, language }) => {
  const getStatusConfig = () => {
    switch (result) {
      case 'Real':
        return { 
          icon: <ShieldCheck size={40} />, 
          color: '#4f46e5', 
          bg: 'rgba(79, 70, 229, 0.1)',
          text: language === 'en' ? 'Authentic' : 'నిజమైనది'
        };
      case 'Fake':
        return { 
          icon: <ShieldAlert size={40} />, 
          color: '#ef4444', 
          bg: 'rgba(239, 68, 68, 0.1)',
          text: language === 'en' ? 'Fabricated' : 'అబద్ధం'
        };
      default:
        return { 
          icon: <ShieldQuestion size={40} />, 
          color: '#f59e0b', 
          bg: 'rgba(245, 158, 11, 0.1)',
          text: language === 'en' ? 'Uncertain' : 'నిర్ధారించబడలేదు'
        };
    }
  };

  const config = getStatusConfig();

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-4xl px-4 flex flex-col items-center"
    >
      <div className="glass w-full overflow-hidden accent-glow-border relative group rounded-none">
        {/* Color Highlight Bar */}
        <div className="h-2 w-full" style={{ backgroundColor: config.color }} />
        
        <div className="flex flex-col md:flex-row min-h-[400px]">
           {/* Visual Summary Center */}
           <div 
             className="p-12 flex flex-col items-center justify-center gap-10 border-b md:border-b-0 md:border-r border-white/5 md:w-[320px] transition-all"
             style={{ backgroundColor: `${config.bg}` }}
           >
              <div 
                className="p-6 transition-transform group-hover:scale-110 duration-500 rounded-none"
                style={{ color: config.color, backgroundColor: 'rgba(0,0,0,0.5)', border: `1px solid ${config.color}40` }}
              >
                {config.icon}
              </div>
              <ConfidenceGauge value={confidence} color={config.color} />
           </div>

           {/* Content Center */}
           <div className="p-12 flex-1 flex flex-col items-center text-center gap-8 bg-black/20">
              <div className="flex flex-col items-center gap-4">
                 <div className="flex items-center gap-3 px-4 py-1.5 bg-white/5 border border-white/10 rounded-none">
                    <Fingerprint size={16} className="text-cyan-400" />
                    <span className="text-xs font-black uppercase tracking-[0.4em] text-zinc-500">Security Core Analysis</span>
                 </div>
                 <h1 className="text-6xl font-space font-black text-white tracking-widest">{config.text}</h1>
              </div>

              <div className="w-full relative group/text">
                <div className="absolute inset-0 bg-indigo-500/5 blur-xl group-hover/text:bg-indigo-500/10 transition-colors" />
                <div className="relative p-10 bg-black/40 border border-white/10 shadow-2xl rounded-none">
                   <p className="text-xl text-zinc-300 leading-relaxed font-semibold italic text-center">
                     "{reasoning}"
                   </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-8 text-[10px] font-black uppercase tracking-widest text-zinc-600 border-t border-white/5 pt-8 w-full mt-4">
                 <div className="flex items-center gap-3">
                    <Zap size={14} className="text-indigo-400 fill-indigo-400" />
                    <span>Fact-Checked via LlamaIndex</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-cyan-400 animate-pulse" />
                    <span>Real-time verification</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultView;
