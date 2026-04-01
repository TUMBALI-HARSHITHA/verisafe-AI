"use client";

import React from 'react';
import { Mail, Phone, Users, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="w-full flex flex-col items-center pt-24 pb-16 px-6">
      <div className="w-full max-w-4xl glass p-12 accent-glow-border rounded-none flex flex-col md:flex-row justify-between gap-12 bg-black/40">
        
        {/* Team Section */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-indigo-500/20 border border-indigo-500/30">
               <Users size={16} className="text-cyan-400" />
             </div>
             <span className="text-[10px] font-space font-black uppercase tracking-[0.4em] text-indigo-300">Development Team</span>
          </div>
          <div className="flex flex-col gap-2">
             <h4 className="text-xl font-bold text-white">Harshitha.T</h4>
             <h4 className="text-xl font-bold text-white">Rajasri.N</h4>
             <h4 className="text-xl font-bold text-white">Nayana Sri. N</h4>
          </div>
        </div>

        {/* Contact Section */}
        <div className="flex flex-col gap-6">
           <div className="flex items-center gap-3">
             <div className="p-2 bg-indigo-500/20 border border-indigo-500/30">
               <Shield size={16} className="text-cyan-400" />
             </div>
             <span className="text-[10px] font-space font-black uppercase tracking-[0.4em] text-indigo-300">Official Channel</span>
          </div>
          <div className="flex flex-col gap-4 text-zinc-400 text-sm font-semibold">
             <a href="tel:+917680068177" className="flex items-center gap-3 hover:text-white transition-colors">
                <Phone size={16} className="text-indigo-400" />
                <span>+91 7680068177</span>
             </a>
             <a href="mailto:harshithatumbali2007@gmail.com" className="flex items-center gap-3 hover:text-white transition-colors">
                <Mail size={16} className="text-indigo-400" />
                <span>harshithatumbali2007@gmail.com</span>
             </a>
          </div>
        </div>

        {/* System ID Section */}
        <div className="flex flex-col justify-end text-right md:text-left">
           <span className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-600 mb-2">// SECURITY STATUS: ACTIVE</span>
           <span className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-700">© 2026 VERISAFE AI // ALL RIGHTS RESERVED</span>
        </div>
      </div>

      <div className="mt-16 text-zinc-800 text-[10px] font-black uppercase tracking-[0.5em] select-none">
        DECRYPTING TRUTH AT THE SPEED OF LIGHT
      </div>
    </footer>
  );
};

export default Footer;
