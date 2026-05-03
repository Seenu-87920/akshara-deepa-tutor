import React, { useState } from 'react';
import { Home, BookOpen, GraduationCap, MessageSquare, Menu, X, BarChart2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  active: boolean;
  onClick: () => void;
}

function NavItem({ icon: Icon, label, active, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 w-full group relative",
        active 
          ? "bg-amber-50 text-amber-700 shadow-sm border border-amber-100" 
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
      )}
    >
      <Icon className={cn("w-5 h-5", active ? "text-amber-600" : "group-hover:scale-110 transition-transform")} />
      <span className="font-bold tracking-tight">{label}</span>
      {active && <div className="absolute left-0 w-1 h-6 bg-amber-500 rounded-full" />}
    </button>
  );
}

export default function Layout({ children, activeTab, onTabChange, progress }: { 
  children: React.ReactNode; 
  activeTab: string;
  onTabChange: (tab: string) => void;
  progress: number;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'syllabus', label: 'Syllabus Tracker', icon: BookOpen },
    { id: 'quiz', label: 'Quiz Lab', icon: GraduationCap },
    { id: 'tutor', label: 'Deepa AI Tutor', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-slate-200 px-4 py-4 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center shadow-inner">
            <BarChart2 className="text-white w-5 h-5" />
          </div>
          <h1 className="text-lg font-bold text-slate-800 tracking-tight italic">Akshara <span className="text-amber-600">Deepa</span></h1>
        </div>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 hidden md:block",
        isMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center shadow-inner">
              <BarChart2 className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-slate-800 tracking-tight italic">Akshara <span className="text-amber-600 font-bold">Deepa</span></h1>
              <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase mt-0.5">Education Hub</p>
            </div>
          </div>

          <nav className="space-y-1.5 flex-1">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 px-2">Learning Path</h3>
            {navigation.map((item) => (
              <NavItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                active={activeTab === item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setIsMenuOpen(false);
                }}
              />
            ))}
          </nav>

          <div className="mt-auto space-y-4">
            <div className="p-5 bg-indigo-900 rounded-2xl shadow-lg text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mt-12 group-hover:scale-110 transition-transform duration-500" />
              <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-2">My Profile</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-indigo-800 border-2 border-indigo-700 flex items-center justify-center font-bold text-indigo-400">
                  SM
                </div>
                <div>
                  <p className="text-sm font-bold">Srinivasa M</p>
                  <p className="text-[10px] text-indigo-300">10th Grade SSLC</p>
                </div>
              </div>
              <div className="w-full bg-indigo-950 h-1.5 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full transition-all duration-700" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-[10px] text-indigo-300 mt-2 font-medium italic">{progress}% Mission Complete</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-auto relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="max-w-6xl mx-auto"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </div>
  );
}
