import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Bookmark } from '../types';

interface BookmarkContextType {
  bookmarks: Bookmark[];
  addBookmark: (topicId: string, subtopicId?: string) => void;
  removeBookmark: (topicId: string, subtopicId?: string) => void;
  isBookmarked: (topicId: string, subtopicId?: string) => boolean;
  getBookmark: (topicId: string, subtopicId?: string) => Bookmark | undefined;
  setTargetDate: (topicId: string, date: string, subtopicId?: string) => void;
  markComplete: (topicId: string, subtopicId?: string) => void;
  getTopicBookmarks: (topicId: string) => Bookmark[];
}

const BookmarkContext = createContext<BookmarkContextType | undefined>(undefined);

function matchBookmark(b: Bookmark, topicId: string, subtopicId?: string): boolean {
  return b.topicId === topicId && b.subtopicId === subtopicId;
}

export function BookmarkProvider({ children }: { children: ReactNode }) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('devprep-bookmarks');
    if (stored) {
      setBookmarks(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('devprep-bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const addBookmark = (topicId: string, subtopicId?: string) => {
    setBookmarks(prev => {
      if (prev.some(b => matchBookmark(b, topicId, subtopicId))) return prev;
      return [...prev, {
        topicId,
        subtopicId,
        createdAt: new Date().toISOString(),
        completed: false,
      }];
    });
  };

  const removeBookmark = (topicId: string, subtopicId?: string) => {
    setBookmarks(prev => prev.filter(b => !matchBookmark(b, topicId, subtopicId)));
  };

  const isBookmarked = (topicId: string, subtopicId?: string): boolean => {
    return bookmarks.some(b => matchBookmark(b, topicId, subtopicId));
  };

  const getBookmark = (topicId: string, subtopicId?: string): Bookmark | undefined => {
    return bookmarks.find(b => matchBookmark(b, topicId, subtopicId));
  };

  const setTargetDate = (topicId: string, date: string, subtopicId?: string) => {
    setBookmarks(prev => prev.map(b =>
      matchBookmark(b, topicId, subtopicId) ? { ...b, targetDate: date } : b
    ));
  };

  const markComplete = (topicId: string, subtopicId?: string) => {
    setBookmarks(prev => prev.map(b =>
      matchBookmark(b, topicId, subtopicId)
        ? { ...b, completed: !b.completed, completedAt: !b.completed ? new Date().toISOString() : undefined }
        : b
    ));
  };

  const getTopicBookmarks = (topicId: string): Bookmark[] => {
    return bookmarks.filter(b => b.topicId === topicId);
  };

  return (
    <BookmarkContext.Provider value={{
      bookmarks,
      addBookmark,
      removeBookmark,
      isBookmarked,
      getBookmark,
      setTargetDate,
      markComplete,
      getTopicBookmarks,
    }}>
      {children}
    </BookmarkContext.Provider>
  );
}

export function useBookmarks() {
  const context = useContext(BookmarkContext);
  if (!context) throw new Error('useBookmarks must be used within BookmarkProvider');
  return context;
}
