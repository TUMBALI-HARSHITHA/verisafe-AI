"use client";

import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, ThumbsDown, Send, User, ChevronRight, Activity, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Comment {
  id: number;
  user_name: string;
  comment: string;
  created_at: string;
}

interface CommunityCenterProps {
  analysisId: number;
  comments: Comment[];
  onAddComment: (userName: string, text: string) => void;
  onSendFeedback: (isCorrect: boolean) => void;
}

const CommunityCenter: React.FC<CommunityCenterProps> = ({ analysisId, comments, onAddComment, onSendFeedback }) => {
  const [userName, setUserName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim() && commentText.trim()) {
      onAddComment(userName, commentText);
      setCommentText('');
    }
  };

  const handleFeedback = (isCorrect: boolean) => {
    onSendFeedback(isCorrect);
    setFeedbackSent(true);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-4xl px-4 flex flex-col items-center mt-8 pb-32"
    >
      <div className="w-full flex flex-col gap-10">
        {/* Sharp Feedback Center */}
        <div className="glass p-10 flex flex-col items-center text-center gap-6 accent-glow-border bg-indigo-600/5 hover:bg-indigo-600/10 transition-colors rounded-none">
          <div className="w-14 h-14 bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center shadow-lg shadow-indigo-500/10 rounded-none">
            <Activity className="text-cyan-400" size={24} />
          </div>
          <div className="flex flex-col gap-2">
             <span className="text-[12px] font-space font-black uppercase tracking-[0.4em] text-indigo-400">Analysis Human Feedback Loop</span>
             <span className="text-zinc-200 text-lg font-bold leading-tight">Was this AI analysis accurate? Join our digital verification network.</span>
          </div>
          
          <AnimatePresence mode="wait">
            {feedbackSent ? (
               <motion.div 
                 initial={{ opacity: 0, scale: 0.98 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="flex items-center gap-3 px-8 py-4 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-emerald-500/10 rounded-none"
               >
                 <ShieldCheck size={18} /> FEEDBACK REGISTERED // THANK YOU
               </motion.div>
            ) : (
               <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="flex gap-6">
                 <button onClick={() => handleFeedback(true)} className="vibrant-btn px-10 py-4 text-xs tracking-widest hover:translate-y-[-2px] transition-transform rounded-none">Correct</button>
                 <button onClick={() => handleFeedback(false)} className="px-10 py-4 bg-white/5 border border-white/10 hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-400 transition-all text-xs font-black uppercase tracking-widest rounded-none">Incorrect</button>
               </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sharp Structured Discussion Center */}
        <div className="glass bg-white/5 border-white/10 overflow-hidden rounded-none">
          <div className="bg-black/30 w-full p-12">
             <div className="flex items-center justify-between mb-12 pb-6 border-b border-white/10">
                <h3 className="text-2xl font-space font-black text-white flex items-center gap-4">
                  <MessageSquare size={24} className="text-cyan-400" />
                  Community Logs
                </h3>
                <div className="px-3 py-1 bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-zinc-500 rounded-none">
                  {comments.length} ENTRIES LOGGED
                </div>
             </div>

             <div className="flex flex-col items-center gap-8 w-full">
                {comments.length === 0 ? (
                  <div className="text-zinc-700 text-xs font-black uppercase tracking-[0.5em] py-20 text-center w-full bg-black/20 border border-white/5">
                    // DATABASE READY // NO ENTRIES LOGGED //
                  </div>
                ) : (
                  comments.map((comment) => (
                    <motion.div 
                      key={comment.id} 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="w-full flex gap-6 p-8 bg-white/[0.03] border border-white/10 hover:border-indigo-500/30 transition-all group rounded-none"
                    >
                      <div className="w-14 h-14 bg-zinc-900 border border-white/10 flex items-center justify-center shrink-0 shadow-2xl group-hover:bg-indigo-500/10 transition-colors rounded-none">
                        <User size={24} className="text-zinc-600 group-hover:text-cyan-400 transition-colors" />
                      </div>
                      <div className="flex-1 flex flex-col gap-3">
                         <div className="flex items-center gap-3">
                            <span className="font-space font-black text-xs uppercase tracking-widest text-indigo-400">{comment.user_name}</span>
                            <ChevronRight size={12} className="text-zinc-800" />
                            <span className="text-[10px] font-black uppercase text-zinc-700">Verification Feed Entry</span>
                         </div>
                         <p className="text-lg text-zinc-300 leading-relaxed font-semibold italic">"{comment.comment}"</p>
                      </div>
                    </motion.div>
                  ))
                )}
             </div>

             <form onSubmit={handleSubmitComment} className="mt-16 pt-12 border-t border-white/10 flex flex-col items-center gap-6">
                <div className="w-full flex flex-col md:flex-row gap-6">
                   <input 
                     type="text" 
                     placeholder="USER_NAME" 
                     className="visible-input md:w-1/3 text-xs font-black tracking-[0.3em] uppercase rounded-none"
                     value={userName}
                     onChange={(e) => setUserName(e.target.value)}
                   />
                   <div className="flex-1 relative">
                     <input 
                       type="text" 
                       placeholder="LOG EVIDENCE OR REASONING HERE..." 
                       className="visible-input w-full text-sm font-semibold rounded-none"
                       value={commentText}
                       onChange={(e) => setCommentText(e.target.value)}
                     />
                     <button 
                       type="submit"
                       className="absolute right-3 top-3 p-3 bg-indigo-500 text-white hover:bg-cyan-500 hover:scale-105 transition-all shadow-xl shadow-indigo-500/20 rounded-none"
                     >
                       <Send size={18} />
                     </button>
                   </div>
                </div>
             </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CommunityCenter;
