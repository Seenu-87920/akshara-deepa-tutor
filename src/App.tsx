/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Layout from './components/layout/Layout';
import Dashboard from './components/dashboard/Dashboard';
import SyllabusTracker from './components/syllabus/SyllabusTracker';
import QuizModule from './components/quiz/QuizModule';
import AITutor from './components/ai/AITutor';

import { useLocalStorage } from './lib/hooks';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [completedChapters, setCompletedChapters] = useLocalStorage<string[]>('ad-completed-chapters', []);
  const [quizScores, setQuizScores] = useLocalStorage<number[]>('ad-quiz-scores', []);

  const totalChapters = 35;
  const progressPercent = Math.round((completedChapters.length / totalChapters) * 100);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard completedChapters={completedChapters} quizScores={quizScores} />;
      case 'syllabus':
        return <SyllabusTracker completedChapters={completedChapters} setCompletedChapters={setCompletedChapters} />;
      case 'quiz':
        return <QuizModule onComplete={(score) => setQuizScores([...quizScores, score])} />;
      case 'tutor':
        return <AITutor />;
      default:
        return <Dashboard completedChapters={completedChapters} quizScores={quizScores} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab} progress={progressPercent}>
      {renderContent()}
    </Layout>
  );
}


