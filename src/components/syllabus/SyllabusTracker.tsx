import React, { useState } from 'react';
import { SYLLABUS } from '../../constants';
import { CheckCircle2, Circle, ChevronRight, BookOpen } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

export default function SyllabusTracker({ completedChapters, setCompletedChapters }: {
  completedChapters: string[],
  setCompletedChapters: (val: string[] | ((prev: string[]) => string[])) => void
}) {
  const [expandedSubject, setExpandedSubject] = useState<string | null>('science');

  const toggleChapter = (id: string) => {
    setCompletedChapters(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">Syllabus Tracker</h2>
          <p className="text-slate-500">Track your journey through the SSLC syllabus.</p>
        </div>
        <div className="bg-amber-500 px-4 py-2 rounded-xl text-white font-black text-sm shadow-md">
          {completedChapters.length} / {SYLLABUS.reduce((acc, s) => acc + s.chapters.length, 0)} DONE
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {SYLLABUS.map((subject) => {
          const subjectCompleted = subject.chapters.filter(c => completedChapters.includes(c.id)).length;
          const totalChapters = subject.chapters.length;
          const progress = (subjectCompleted / totalChapters) * 100;
          const isExpanded = expandedSubject === subject.id;

          return (
            <div key={subject.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all group hover:border-amber-200">
              <button 
                onClick={() => setExpandedSubject(isExpanded ? null : subject.id)}
                className="w-full p-6 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center transition-transform group-hover:scale-110">
                    <BookOpen className="text-amber-500 w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg font-bold text-slate-800 tracking-tight">{subject.title}</h3>
                    <div className="flex items-center gap-4">
                       <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full transition-all duration-700" style={{ width: `${progress}%` }} />
                      </div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{subjectCompleted}/{totalChapters}</span>
                    </div>
                  </div>
                </div>
                <ChevronRight className={cn("w-5 h-5 text-slate-300 transition-transform", isExpanded && "rotate-90 text-amber-500")} />
              </button>

              {isExpanded && (
                <div className="border-t border-slate-100 bg-slate-50/50 p-2 space-y-1">
                  {subject.chapters.map((chapter, idx) => {
                    const isDone = completedChapters.includes(chapter.id);
                    return (
                      <motion.button
                        key={chapter.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        onClick={() => toggleChapter(chapter.id)}
                        className={cn(
                          "w-full flex items-center justify-between p-4 rounded-xl transition-all group",
                          isDone ? "bg-white text-indigo-900 border border-indigo-100 shadow-sm" : "text-slate-600 hover:bg-white border border-transparent"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          {isDone ? (
                            <CheckCircle2 className="w-5 h-5 text-indigo-500" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-200 group-hover:text-amber-400 transition-colors" />
                          )}
                          <span className={cn("font-bold text-sm", isDone && "line-through opacity-50")}>
                            {chapter.title}
                          </span>
                        </div>
                        {isDone && <span className="text-[10px] font-black bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-lg uppercase tracking-widest">Done</span>}
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
