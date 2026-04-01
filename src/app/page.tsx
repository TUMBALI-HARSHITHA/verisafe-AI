"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import AnalysisConsole from '@/components/AnalysisConsole';
import ResultView from '@/components/ResultView';
import CommunityCenter from '@/components/CommunityCenter';
import Footer from '@/components/Footer';
import { motion, AnimatePresence } from 'framer-motion';

// API Base URL - update if different
const API_BASE = "http://localhost:8000";

interface AnalysisResult {
  id: number;
  result: 'Real' | 'Fake' | 'Uncertain';
  confidence: number;
  reasoning: string;
}

interface Comment {
  id: number;
  user_name: string;
  comment: string;
  created_at: string;
}

export default function Home() {
  const [language, setLanguage] = useState<'en' | 'te'>('en');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);

  // Fetch comments when a result is loaded
  useEffect(() => {
    if (result) {
      fetchComments(result.id);
    }
  }, [result]);

  const fetchComments = async (analysisId: number) => {
    try {
      const response = await fetch(`${API_BASE}/comments/${analysisId}`);
      if (response.ok) {
        const data = await response.json();
        setComments(data);
      }
    } catch (error) {
      console.error("Failed to fetch comments:", error);
    }
  };

  const handleAnalyze = async (text: string, image: File | null) => {
    setIsLoading(true);
    setResult(null);
    setComments([]);

    const formData = new FormData();
    if (text) formData.append('text', text);
    if (image) formData.append('image', image);
    formData.append('language', language);

    try {
      const response = await fetch(`${API_BASE}/analyze`, {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        setResult(data);
      } else {
        alert("Analysis failed. Please check if the backend is running.");
      }
    } catch (error) {
      console.error("Analysis Error:", error);
      alert("Network error. Could not connect to the analysis engine.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddComment = async (userName: string, commentText: string) => {
    if (!result) return;

    const formData = new FormData();
    formData.append('user_name', userName);
    formData.append('comment', commentText);

    try {
      const response = await fetch(`${API_BASE}/comments/${result.id}`, {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        // Refresh comments
        fetchComments(result.id);
      }
    } catch (error) {
      console.error("Failed to add comment:", error);
    }
  };

  const handleSendFeedback = async (isCorrect: boolean) => {
    if (!result) return;

    const formData = new FormData();
    formData.append('analysis_id', result.id.toString());
    formData.append('is_correct', isCorrect ? '1' : '0');

    try {
      await fetch(`${API_BASE}/feedback`, {
        method: 'POST',
        body: formData,
      });
    } catch (error) {
      console.error("Failed to send feedback:", error);
    }
  };

  return (
    <main className="min-h-screen pb-48">
      <Navbar language={language} setLanguage={setLanguage} />

      <div
        style={{ paddingTop: '15rem' }}
        className="flex flex-col items-center relative overflow-hidden"
      >
        {/* Vibrant Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-0 px-6 z-10"
        >
          <motion.h1
            className={`${language === 'en' ? 'text-8xl md:text-9xl' : 'text-6xl md:text-[7.5rem]'} hero-heading mb-12 text-white leading-[1.2]`}
          >
            {language === 'en' ? 'VERI' : 'నిజం '}
            <span className="text-gradient-vibrant">
              {language === 'en' ? 'SAFE' : 'ముఖ్యం'}
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.5, duration: 1 }}
            className={`text-indigo-300 ${language === 'en' ? 'text-[10px] md:text-[12px] tracking-[0.6em]' : 'text-[14px] md:text-[16px] tracking-normal'} font-black max-w-3xl mx-auto uppercase mb-40 text-center`}
          >
            {/* Intelligent Dynamic Reveal */}
            {language === 'en' ? (
              'Truth verification at the speed of thought'.split('').map((char, i) => (
                <motion.span key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 + i * 0.03 }}>
                  {char}
                </motion.span>
              ))
            ) : (
              <motion.span initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }}>
                వార్తలు, సందేశాల యొక్క యదార్థతను తెలుసుకోవడానికి అధునాతన AI సాంకేతికత.
              </motion.span>
            )}
          </motion.div>
        </motion.div>

        {/* Centered Application Column */}
        <div className="w-full max-w-4xl flex flex-col items-center gap-12 z-20"> {/* Tightened gap between boxes */}
          <AnalysisConsole onAnalyze={handleAnalyze} isLoading={isLoading} />

          <AnimatePresence mode="wait">
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full flex flex-col items-center gap-12"
              >
                <ResultView
                  result={result.result}
                  confidence={result.confidence}
                  reasoning={result.reasoning}
                  language={language}
                />

                <CommunityCenter
                  analysisId={result.id}
                  comments={comments}
                  onAddComment={handleAddComment}
                  onSendFeedback={handleSendFeedback}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Final Footer Section */}
          <Footer />
        </div>

        {/* Cyber-Pro Background Elements */}
        <div className="fixed inset-0 -z-50 pointer-events-none">
          <div className="absolute top-[20%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 blur-[150px] animate-pulse" />
          <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/10 blur-[120px]" />
          <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-indigo-500/10 to-transparent" />
        </div>
      </div>
    </main>
  );
}
