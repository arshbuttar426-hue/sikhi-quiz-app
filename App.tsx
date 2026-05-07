/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { QUESTIONS } from './questions';
import { GLOSSARY, INTRO_TEXT, FUN_FACTS } from './constants';
import { Check, X, RefreshCw, Trophy, Info, ArrowRight, BookOpen, Play, Home, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [mode, setMode] = useState<'welcome' | 'quiz' | 'glossary'>('welcome');

  const currentQuestion = QUESTIONS[currentIdx];
  const progress = ((currentIdx + 1) / QUESTIONS.length) * 100;

  const handleSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedIdx(index);
    setIsAnswered(true);
    if (index === currentQuestion.correctAnswerIndex) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedIdx(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
    setMode('quiz');
  };

  const WelcomeScreen = () => (
    <div className="min-h-screen bg-[#F7F3ED] text-[#2D2A26] flex items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl w-full bg-white rounded-[2.5rem] shadow-2xl border border-[#E5E0D8] overflow-hidden"
      >
        <div className="grid md:grid-cols-2">
          <div className="bg-[#8B4513] p-12 text-white flex flex-col justify-center">
            <h1 className="text-5xl font-serif font-bold mb-6 leading-tight">Wisdom of the Gurus</h1>
            <p className="text-xl text-white/80 font-light mb-8 italic">
              "Truth is higher than everything, but higher still is truthful living." 
              <span className="block mt-2 font-bold">— Guru Nanak Dev Ji</span>
            </p>
            <div className="space-y-4">
              <button 
                onClick={() => setMode('quiz')}
                className="w-full flex items-center justify-center gap-3 bg-[#C27803] hover:bg-[#D48F1A] text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-black/10"
              >
                <Play size={20} fill="currentColor" />
                Start Quiz
              </button>
              <button 
                onClick={() => setMode('glossary')}
                className="w-full flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 text-white py-4 rounded-xl font-bold transition-all border border-white/20"
              >
                <BookOpen size={20} />
                Explore Glossary
              </button>
            </div>
          </div>
          <div className="p-12 bg-white">
            <h2 className="text-2xl font-serif font-bold text-[#8B4513] mb-6 border-b border-[#F1EDE7] pb-4">Core Principles</h2>
            <div className="space-y-6">
              {INTRO_TEXT.principles.map((p, i) => (
                <div key={i} className="group">
                  <h3 className="font-bold text-[#C27803] text-lg flex items-center gap-2 mb-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C27803]"></div>
                    {p.title}
                  </h3>
                  <p className="text-[#7D7468] text-sm leading-relaxed group-hover:text-[#4B4339] transition-colors">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );

  const GlossaryScreen = () => (
    <div className="min-h-screen bg-[#F7F3ED] text-[#2D2A26] flex flex-col font-sans">
      <div className="max-w-5xl mx-auto w-full px-6 py-12">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-serif font-bold text-[#8B4513]">Essential Concepts</h1>
            <p className="text-[#7D7468] uppercase tracking-widest text-sm mt-1 font-bold">The Vocabulary of Sikhi</p>
          </div>
          <button 
            onClick={() => setMode('welcome')}
            className="p-3 bg-white border border-[#E5E0D8] rounded-full hover:bg-[#F1EDE7] transition-all text-[#7D7468]"
          >
            <Home size={24} />
          </button>
        </header>

        <div className="grid gap-6 sm:grid-cols-2">
          {GLOSSARY.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white p-8 rounded-2xl border border-[#E5E0D8] shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-serif font-bold text-[#C27803] mb-3 border-b border-[#F1EDE7] pb-2">{item.term}</h3>
              <p className="text-[#4B4339] leading-relaxed">{item.definition}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button 
            onClick={() => setMode('quiz')}
            className="flex items-center gap-3 px-10 py-5 bg-[#8B4513] text-white rounded-xl font-bold hover:bg-[#723910] transition-colors shadow-xl shadow-[#8B4513]/20"
          >
            Ready to Begin the Quiz?
            <Play size={20} fill="currentColor" />
          </button>
        </div>
      </div>
    </div>
  );

  if (mode === 'welcome') return <WelcomeScreen />;
  if (mode === 'glossary') return <GlossaryScreen />;

  if (isFinished) {
    return (
      <div className="min-h-screen bg-[#F7F3ED] text-[#2D2A26] flex items-center justify-center p-6 font-sans">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-12 rounded-3xl shadow-xl border border-[#E5E0D8] max-w-2xl w-full text-center"
        >
          <div className="w-24 h-24 bg-[#F1EDE7] rounded-full flex items-center justify-center mx-auto mb-6 text-[#C27803]">
            <Trophy size={48} />
          </div>
          <h1 className="text-4xl font-serif font-bold text-[#8B4513] mb-4">Quiz Completed!</h1>
          <p className="text-[#7D7468] text-lg mb-8">
            You have successfully explored the journey of the Sikh Gurus.
          </p>
          
          <div className="bg-[#F1EDE7] p-8 rounded-2xl mb-8 flex flex-col items-center">
            <span className="text-sm uppercase tracking-widest text-[#7D7468] mb-2 font-bold">Your Score</span>
            <div className="text-6xl font-serif font-bold text-[#C27803]">
              {score} <span className="text-2xl text-[#BDB4A8] font-normal">/ {QUESTIONS.length}</span>
            </div>
            <p className="mt-4 text-[#4B4339]">
              {score === QUESTIONS.length ? "Incredible! A perfect understanding of Sikh History." : 
               score > QUESTIONS.length / 2 ? "Great job! You have a strong grasp of the Gurus' teachings." : 
               "A good start! Continue learning about the rich legacy of Sikhism."}
            </p>
          </div>

          <button 
            onClick={resetQuiz}
            className="flex items-center gap-2 px-10 py-4 bg-[#8B4513] text-white rounded-xl font-bold hover:bg-[#723910] transition-colors mx-auto shadow-lg shadow-[#8B4513]/20"
          >
            <RefreshCw size={20} />
            Start Over
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F3ED] text-[#2D2A26] flex flex-col font-sans selection:bg-[#C27803]/20">
      <div className="max-w-7xl mx-auto w-full px-6 py-8 flex flex-col flex-1">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-10 border-b border-[#E5E0D8] pb-8 gap-4">
          <div>
            <h1 className="text-4xl font-serif font-bold text-[#8B4513]">Sikhi Wisdom Quiz</h1>
            <p className="text-sm text-[#7D7468] uppercase tracking-widest mt-1 font-semibold">The Life & Legacy of the Ten Gurus</p>
          </div>
          <div className="flex items-center gap-8 bg-white/50 p-4 rounded-2xl border border-[#E5E0D8]">
            <div className="text-right hidden sm:block">
              <div className="text-xs text-[#7D7468] uppercase mb-1 font-bold">Progress</div>
              <div className="w-48 h-2 bg-[#E5E0D8] rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-[#C27803]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                />
              </div>
            </div>
            <div className="text-4xl font-serif font-bold text-[#C27803]">
              {String(currentIdx + 1).padStart(2, '0')}
              <span className="text-xl text-[#BDB4A8] font-normal">/{QUESTIONS.length}</span>
            </div>
          </div>
        </header>

        <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Question & Options */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-[#E5E0D8] flex-1 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Info size={120} />
              </div>
              
              <span className="inline-block px-4 py-1.5 bg-[#F1EDE7] text-[#8B4513] text-xs font-bold rounded-lg mb-6 uppercase tracking-wider">
                Teachings & History
              </span>
              
              <h2 className="text-2xl md:text-3xl font-serif leading-tight mb-10 text-[#2D2A26]">
                {currentQuestion.question}
              </h2>

              <div className="space-y-4">
                {currentQuestion.options.map((option, idx) => {
                  const isCorrect = idx === currentQuestion.correctAnswerIndex;
                  const isSelected = idx === selectedIdx;
                  
                  let buttonClass = "w-full flex items-center p-5 border border-[#E5E0D8] rounded-2xl bg-[#FAFAF9] transition-all duration-300 ";
                  let icon = null;

                  if (isAnswered) {
                    if (isCorrect) {
                      buttonClass = "w-full flex items-center p-5 border-2 border-[#C27803] rounded-2xl bg-[#FDF8F0] shadow-sm ring-1 ring-[#C27803] ";
                      icon = <Check className="ml-auto text-[#C27803]" size={24} />;
                    } else if (isSelected) {
                      buttonClass = "w-full flex items-center p-5 border-2 border-[#991B1B] rounded-2xl bg-[#FEF2F2] shadow-sm ";
                      icon = <X className="ml-auto text-[#991B1B]" size={24} />;
                    } else {
                      buttonClass += "opacity-50 grayscale-[0.5] ";
                    }
                  } else {
                    buttonClass += "hover:bg-white hover:border-[#C27803] hover:shadow-md cursor-pointer ";
                  }

                  return (
                    <button 
                      key={idx}
                      onClick={() => handleSelect(idx)}
                      disabled={isAnswered}
                      className={buttonClass}
                    >
                      <span className={`w-10 h-10 flex items-center justify-center rounded-full mr-5 text-sm font-bold transition-colors
                        ${isAnswered && isCorrect ? 'bg-[#C27803] text-white' : 
                          isAnswered && isSelected ? 'bg-[#991B1B] text-white' : 
                          'border border-[#E5E0D8] bg-white text-[#7D7468]'}`}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className={`text-lg transition-colors ${isAnswered && isCorrect ? 'text-[#C27803] font-bold' : isAnswered && isSelected ? 'text-[#991B1B] font-bold' : 'text-[#4B4339]'}`}>
                        {option}
                      </span>
                      {icon}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <button 
                onClick={() => { if (currentIdx > 0) setCurrentIdx(c => c - 1); setSelectedIdx(null); setIsAnswered(false); }}
                disabled={currentIdx === 0}
                className="px-8 py-3.5 rounded-xl border border-[#E5E0D8] text-[#7D7468] font-bold hover:bg-[#F1EDE7] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button 
                onClick={handleNext}
                disabled={!isAnswered}
                className="px-10 py-3.5 rounded-xl bg-[#8B4513] text-white font-bold hover:opacity-90 shadow-lg shadow-[#8B4513]/20 transition-all disabled:opacity-30 disabled:grayscale disabled:cursor-not-allowed flex items-center gap-2"
              >
                {currentIdx === QUESTIONS.length - 1 ? 'Finish Quiz' : 'Next Question'}
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* Right: Detailed Explanation */}
          <div className="lg:col-span-5 flex flex-col">
            <AnimatePresence mode="wait">
              {isAnswered ? (
                <motion.div 
                  key="explanation"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-[#F1EDE7] rounded-[2rem] p-10 border border-[#E5E0D8] h-full flex flex-col relative overflow-hidden overflow-y-auto max-h-[700px] scrollbar-hide"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg
                      ${selectedIdx === currentQuestion.correctAnswerIndex ? 'bg-[#166534]' : 'bg-[#991B1B]'}`}>
                      {selectedIdx === currentQuestion.correctAnswerIndex ? <Check size={28} /> : <X size={28} />}
                    </div>
                    <h3 className={`text-2xl font-bold ${selectedIdx === currentQuestion.correctAnswerIndex ? 'text-[#166534]' : 'text-[#991B1B]'}`}>
                      {selectedIdx === currentQuestion.correctAnswerIndex ? 'Excellent Choice!' : 'Insightful Effort'}
                    </h3>
                  </div>

                  <div className="space-y-6 text-[#4B4339] leading-relaxed">
                    {selectedIdx !== currentQuestion.correctAnswerIndex && (
                      <p className="font-medium bg-white/40 p-4 rounded-xl border border-[#E5E0D8]/50">
                        Your selection, <span className="text-[#991B1B] font-bold">{currentQuestion.options[selectedIdx!]}</span>, represents a different milestone in our history.
                      </p>
                    )}
                    
                    <div className="bg-white p-6 rounded-2xl border border-[#E5E0D8] shadow-sm">
                      <p className="text-xs italic mb-2 uppercase tracking-widest text-[#7D7468] font-bold">Answer Spotlight:</p>
                      <p className="text-2xl font-serif text-[#8B4513] font-bold">{currentQuestion.options[currentQuestion.correctAnswerIndex]}</p>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-bold text-[#8B4513] border-b border-[#E5E0D8] pb-1 inline-block">Historical Context</h4>
                      <p className="text-base text-[#4B4339]">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  </div>

                  <div className="mt-auto pt-8 border-t border-[#E5E0D8]">
                    <div className="bg-[#E5E0D8]/30 p-4 rounded-xl border border-[#E5E0D8] mb-6">
                      <div className="flex items-center gap-2 mb-2 text-[#C27803]">
                        <Sparkles size={16} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Did You Know?</span>
                      </div>
                      <h4 className="text-sm font-bold text-[#8B4513] mb-1">{FUN_FACTS[currentIdx % FUN_FACTS.length].title}</h4>
                      <p className="text-xs text-[#4B4339] leading-relaxed italic">"{FUN_FACTS[currentIdx % FUN_FACTS.length].content}"</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#7D7468] uppercase font-bold tracking-widest">Educational Resource</span>
                      <span className="text-xs text-[#C27803] font-bold underline decoration-dotted underline-offset-4 cursor-pointer">Learn More History</span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-[#F1EDE7] rounded-[2rem] p-10 border border-[#E5E0D8] h-full flex flex-col items-center justify-center text-center text-[#7D7468] min-h-[400px]"
                >
                  <div className="w-24 h-24 bg-[#E5E0D8] rounded-full flex items-center justify-center mb-6 text-[#BDB4A8]">
                    <Info size={48} />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#8B4513] mb-2">Awaiting Selection</h3>
                  <p className="max-w-xs mx-auto">
                    Choose an answer to reveal deep insights and historical context regarding the Guru's legacy.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>

        {/* Footer Progress Indicators */}
        <footer className="mt-12 flex justify-center gap-3 flex-wrap">
          {QUESTIONS.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 transition-all duration-500 rounded-full 
                ${i === currentIdx ? 'w-10 bg-[#C27803]' : 
                  i < currentIdx ? 'w-3 bg-[#8B4513]/40' : 'w-3 bg-[#E5E0D8]'}`} 
            />
          ))}
        </footer>
      </div>
    </div>
  );
}
