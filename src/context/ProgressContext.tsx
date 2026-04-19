import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Progress } from '../types';

interface ProgressContextType {
  progress: Progress;
  toggleSubtopic: (topicId: string, subtopicId: string) => void;
  getTopicProgress: (topicId: string) => number;
  getTotalProgress: () => number;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>({});

  useEffect(() => {
    const stored = localStorage.getItem('devprep-progress');
    if (stored) {
      setProgress(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('devprep-progress', JSON.stringify(progress));
  }, [progress]);

  const toggleSubtopic = (topicId: string, subtopicId: string) => {
    setProgress(prev => ({
      ...prev,
      [topicId]: {
        ...prev[topicId],
        [subtopicId]: !prev[topicId]?.[subtopicId],
      },
    }));
  };

  const getTopicProgress = (topicId: string): number => {
    const topicProgress = progress[topicId];
    if (!topicProgress) return 0;
    const completed = Object.values(topicProgress).filter(Boolean).length;
    return completed;
  };

  const getTotalProgress = (): number => {
    let total = 0;
    let completed = 0;
    Object.values(progress).forEach(topic => {
      const entries = Object.values(topic);
      total += entries.length;
      completed += entries.filter(Boolean).length;
    });
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  return (
    <ProgressContext.Provider value={{
      progress,
      toggleSubtopic,
      getTopicProgress,
      getTotalProgress,
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) throw new Error('useProgress must be used within ProgressProvider');
  return context;
}
