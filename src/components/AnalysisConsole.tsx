"use client";

import React, { useState, useRef } from 'react';
import { Upload, Mic, Trash2, Send, Image as ImageIcon, Loader2, Sparkles, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AnalysisConsoleProps {
  onAnalyze: (text: string, image: File | null) => void;
  isLoading: boolean;
}

const AnalysisConsole: React.FC<AnalysisConsoleProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const startRecording = () => {
    if (!('webkitSpeechRecognition' in window) && !('speechRecognition' in window)) {
      alert("Browser doesn't support speech recognition.");
      return;
    }
    
    // @ts-ignore
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new Recognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    recognition.onstart = () => setIsRecording(true);
    recognition.onend = () => setIsRecording(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setText(prev => prev + (prev ? ' ' : '') + transcript);
    };

    recognition.start();
  };

  const handleSubmit = () => {
    if (!text.trim() && !image) return;
    onAnalyze(text, image);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-4xl px-4"
    >
      <div className="glass p-12 relative overflow-hidden accent-glow-border rounded-none-important">
        {/* Animated Accent Glows */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-600/15 blur-[80px] rounded-none animate-pulse" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-cyan-600/15 blur-[80px] rounded-none animate-pulse" />

        <div className="flex items-center justify-between mb-8 overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 border border-indigo-500/30 rounded-none">
              <Zap size={18} className="text-cyan-400 fill-cyan-400" />
            </div>
            <h2 className="text-sm font-space font-black uppercase tracking-[0.3em] text-indigo-300">Analysis Command Console</h2>
          </div>
          
          <button 
            onClick={() => { setText(''); removeImage(); }}
            className="px-4 py-2 hover:bg-white/5 transition-all text-xs font-black uppercase tracking-widest text-zinc-500 hover:text-white border border-transparent hover:border-white/10 rounded-none"
          >
            Reset [X]
          </button>
        </div>

        <div className="space-y-8">
          {/* SHARP VISIBILITY TEXT AREA */}
          <div className="relative group">
            <textarea
              className="visible-input w-full h-64 p-8 font-medium text-lg leading-relaxed focus:ring-0 outline-none resize-none rounded-none-important shadow-2xl"
              placeholder="PASTE VERIFICATION SOURCE CONTENT HERE..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            
            <div className="absolute bottom-6 right-6 flex items-center gap-2">
               <button 
                  onClick={startRecording}
                  className={`h-12 w-12 flex items-center justify-center transition-all shadow-lg rounded-none border border-indigo-500/30 ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-black text-indigo-400 hover:bg-indigo-600 hover:text-white'}`}
                  title="Voice Command"
               >
                 <Mic size={20} />
               </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 pt-4">
            {/* Visual Context Upload */}
            <div className="flex items-center gap-4">
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                ref={fileInputRef} 
                onChange={handleImageChange}
              />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all text-xs font-black uppercase tracking-widest text-zinc-300 group rounded-none"
              >
                <ImageIcon size={16} className="text-cyan-400" />
                <span>Upload Visual Evidence</span>
              </button>
            </div>

            {/* VIBRANT SHARP SUBMIT BUTTON */}
            <button 
              onClick={handleSubmit}
              disabled={isLoading || (!text.trim() && !image)}
              className={`vibrant-btn py-4 px-12 flex items-center justify-center gap-3 text-sm transition-all rounded-none ${
                isLoading || (!text.trim() && !image) 
                ? 'opacity-20 cursor-not-allowed grayscale' 
                : 'hover:translate-x-[4px]'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>DECRYPTING CONTENT...</span>
                </>
              ) : (
                <>
                  <Zap size={16} className="fill-white" />
                  <span>EXECUTE VERIFICATION [ENTER]</span>
                </>
              )}
            </button>
          </div>

          {/* Sharp Image Preview */}
          <AnimatePresence>
            {imagePreview && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative inline-block mt-4"
              >
                <div className="bg-zinc-900 border border-indigo-500/40 p-2 rounded-none">
                  <img src={imagePreview} alt="Evidence Preview" className="max-h-48 min-w-[200px] object-cover rounded-none" />
                </div>
                <button 
                  onClick={removeImage}
                  className="absolute -top-3 -right-3 w-8 h-8 bg-zinc-900 border border-red-500/50 text-red-500 flex items-center justify-center shadow-2xl hover:bg-red-500 hover:text-white transition-all rounded-none"
                >
                  <Trash2 size={14} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default AnalysisConsole;
