import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_QUESTIONS } from '../../constants';
import { Clock, CheckCircle2, XCircle, ChevronRight, Trophy, RotateCcw } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function QuizModule({ onComplete }: { onComplete: (score: number) => void }) {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'result'>('intro');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    if (gameState === 'result') {
      onComplete(score);
    }
  }, [gameState, score]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState === 'playing' && timeLeft > 0 && !isAnswered) {
      timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0 && gameState === 'playing' && !isAnswered) {
      handleAnswer(-1); // timeout
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft, isAnswered]);

  const startQuiz = () => {
    setGameState('playing');
    setCurrentQuestionIdx(0);
    setScore(0);
    setTimeLeft(60);
    setIsAnswered(false);
    setSelectedOption(null);
  };

  const handleAnswer = (idx: number) => {
    setSelectedOption(idx);
    setIsAnswered(true);
    if (idx === MOCK_QUESTIONS[currentQuestionIdx].correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIdx < MOCK_QUESTIONS.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setTimeLeft(60);
    } else {
      setGameState('result');
    }
  };

  if (gameState === 'intro') {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <div className="w-20 h-20 bg-indigo-100 rounded-3xl flex items-center justify-center mx-auto mb-8">
          <Trophy className="text-indigo-600 w-10 h-10" />
        </div>
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Daily Mock Quiz</h2>
        <p className="text-lg text-slate-600 mb-10">Test your knowledge with 5 quick questions from current chapters. Earn mastery points for every correct answer!</p>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-10 grid grid-cols-2 gap-4 text-left">
          <div className="flex items-center gap-3">
            <Clock className="text-indigo-500" />
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Per Question</p>
              <p className="font-bold text-slate-800">60 Seconds</p>
            </div>
          </div>
           <div className="flex items-center gap-3">
            <CheckCircle2 className="text-indigo-500" />
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Questions</p>
              <p className="font-bold text-slate-800">{MOCK_QUESTIONS.length}</p>
            </div>
          </div>
        </div>
        <button 
          onClick={startQuiz}
          className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all text-xl"
        >
          Begin Mission
        </button>
      </div>
    );
  }

  if (gameState === 'result') {
    const percentage = (score / MOCK_QUESTIONS.length) * 100;
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto py-12 text-center"
      >
        <h2 className="text-4xl font-bold text-slate-900 mb-2">Quiz Complete!</h2>
        <p className="text-slate-500 mb-12">You're making great progress in your SSLC journey.</p>
        
        <div className="relative inline-block mb-12">
          <svg className="w-48 h-48">
            <circle cx="96" cy="96" r="88" fill="none" stroke="#e2e8f0" strokeWidth="16" />
            <motion.circle 
              cx="96" cy="96" r="88" fill="none" stroke="#4f46e5" strokeWidth="16" 
              strokeDasharray={2 * Math.PI * 88}
              initial={{ strokeDashoffset: 2 * Math.PI * 88 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 88 * (1 - percentage / 100) }}
              transition={{ duration: 1, ease: "easeOut" }}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-5xl font-black text-slate-900">{score}/{MOCK_QUESTIONS.length}</p>
            <p className="text-sm font-bold text-slate-400">SCORE</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-10">
          <button 
            onClick={startQuiz}
            className="flex items-center justify-center gap-2 py-4 bg-slate-100 text-slate-700 font-bold rounded-2xl hover:bg-slate-200 transition-all"
          >
            <RotateCcw className="w-5 h-5" /> Retake
          </button>
          <button 
            className="flex items-center justify-center gap-2 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all"
          >
            Review Answers
          </button>
        </div>
      </motion.div>
    );
  }

  const question = MOCK_QUESTIONS[currentQuestionIdx];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-slate-100 rounded-lg text-slate-600 font-bold text-sm">
            Question {currentQuestionIdx + 1} / {MOCK_QUESTIONS.length}
          </div>
           <div className={cn(
             "flex items-center gap-2 px-3 py-1 rounded-lg font-bold text-sm",
             timeLeft < 10 ? "bg-rose-100 text-rose-600" : "bg-indigo-100 text-indigo-600"
           )}>
            <Clock className="w-4 h-4" /> {timeLeft}s
          </div>
        </div>
        <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="bg-indigo-600 h-full transition-all duration-300" 
            style={{ width: `${((currentQuestionIdx + 1) / MOCK_QUESTIONS.length) * 100}%` }}
          />
        </div>
      </div>

      <motion.div
        key={currentQuestionIdx}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-sm"
      >
        <h3 className="text-2xl font-bold text-slate-900 mb-10">{question.question}</h3>
        
        <div className="space-y-4">
          {question.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === question.correctAnswer;
            const isWrong = isSelected && !isCorrect;

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleAnswer(idx)}
                className={cn(
                  "w-full text-left p-5 rounded-2xl border-2 transition-all flex items-center justify-between group",
                  !isAnswered && "border-slate-100 hover:border-indigo-300 hover:bg-indigo-50",
                  isAnswered && isCorrect && "border-emerald-500 bg-emerald-50 text-emerald-900",
                  isAnswered && isWrong && "border-rose-500 bg-rose-50 text-rose-900",
                  isAnswered && !isCorrect && !isSelected && "border-slate-50 bg-slate-50 opacity-50"
                )}
              >
                <div className="flex items-center gap-4">
                   <div className={cn(
                     "w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm",
                     !isAnswered && "bg-slate-100 text-slate-400 group-hover:bg-indigo-200 group-hover:text-indigo-600",
                     isAnswered && isCorrect && "bg-emerald-500 text-white",
                     isAnswered && isWrong && "bg-rose-500 text-white"
                   )}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span className="font-semibold text-lg">{option}</span>
                </div>
                {isAnswered && isCorrect && <CheckCircle2 className="w-6 h-6 text-emerald-500" />}
                {isAnswered && isWrong && <XCircle className="w-6 h-6 text-rose-500" />}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 p-6 bg-slate-50 rounded-2xl border border-slate-200"
          >
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">EXPLANATION</p>
            <p className="text-slate-700 leading-relaxed">{question.explanation}</p>
            
            <button 
              onClick={nextQuestion}
              className="w-full mt-8 flex items-center justify-center gap-2 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
            >
              {currentQuestionIdx === MOCK_QUESTIONS.length - 1 ? 'Finish Quiz' : 'Next Question'} <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
