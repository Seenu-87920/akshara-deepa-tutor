import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { Target, TrendingUp, Zap, Clock } from 'lucide-react';
import { motion } from 'motion/react';

const data = [
  { subject: 'Science', mastery: 85, full: 100 },
  { subject: 'Math', mastery: 65, full: 100 },
  { subject: 'History', mastery: 78, full: 100 },
  { subject: 'Geog', mastery: 90, full: 100 },
  { subject: 'Econ', mastery: 60, full: 100 },
  { subject: 'Civics', mastery: 72, full: 100 },
];

export default function Dashboard({ completedChapters, quizScores }: { 
  completedChapters: string[], 
  quizScores: number[] 
}) {
  const totalChapters = 35; // Updated count
  const chaptersDone = completedChapters.length;
  const progressPercent = Math.round((chaptersDone / totalChapters) * 100);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">Welcome back, Srinivasa!</h2>
        <p className="text-slate-500">Your "Mission Map" is looking strong today. You're 3 chapters away from your weekly goal.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Daily Streak', value: '12 Days', icon: Zap, color: 'text-amber-600', bg: 'bg-amber-100' },
          { label: 'Chapters Done', value: `${chaptersDone} / ${totalChapters}`, icon: Target, color: 'text-indigo-600', bg: 'bg-indigo-100' },
          { label: 'Mission Velocity', value: `${progressPercent}%`, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-100' },
          { label: 'Time Invested', value: '28h 40m', icon: Clock, color: 'text-slate-600', bg: 'bg-slate-100' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 group hover:border-amber-200 transition-colors"
          >
            <div className={`p-3 rounded-xl ${stat.bg} group-hover:scale-110 transition-transform`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-xl font-bold text-slate-900 tracking-tight">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Strength Map */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Strength Map</h3>
              <p className="text-sm text-slate-500">Subject-wise mastery level</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-semibold">
              <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse" />
              LIVE METRICS
            </div>
          </div>
          
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} />
                <Radar
                  name="Mastery"
                  dataKey="mastery"
                  stroke="#f59e0b"
                  fill="#f59e0b"
                  fillOpacity={0.1}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gap Areas */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-2">Gap Areas</h3>
          <p className="text-sm text-slate-500 mb-6">Chapters needing attention based on quiz performance.</p>
          
          <div className="space-y-4">
            {[
              { subject: 'Mathematics', chapter: 'Trigonometry', status: 'High Priority', color: 'bg-rose-500' },
              { subject: 'Science', chapter: 'Heredity', status: 'Moderate', color: 'bg-orange-500' },
              { subject: 'Social', chapter: 'Advent of Europeans', status: 'Review Needed', color: 'bg-amber-500' },
            ].map((gap) => (
              <div key={gap.chapter} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{gap.subject}</p>
                  <div className={`h-1.5 w-1.5 rounded-full ${gap.color}`} />
                </div>
                <p className="font-bold text-slate-800">{gap.chapter}</p>
                <p className="text-xs text-slate-500">{gap.status}</p>
              </div>
            ))}
          </div>

          <button className="w-full mt-8 py-3 bg-indigo-50 text-indigo-700 font-bold rounded-xl hover:bg-indigo-100 transition-colors">
            View All Insights
          </button>
        </div>
      </div>
    </div>
  );
}
