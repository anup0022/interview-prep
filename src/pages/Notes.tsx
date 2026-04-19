import { useState, useEffect, useCallback, useRef, type CSSProperties } from 'react';
import { topics } from '../data/topics';
import { Note } from '../types';

export default function Notes() {
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');
  const bookRef = useRef<HTMLDivElement>(null);

  const allNotes: (Note & { topicTitle: string; topicColor: string })[] = topics.flatMap(t =>
    t.notes.map(n => ({ ...n, topicTitle: t.title, topicColor: t.color }))
  );

  const filteredNotes = selectedTopic === 'all'
    ? allNotes
    : allNotes.filter(n => n.topicTitle === selectedTopic);

  // Reset page when filter changes
  useEffect(() => {
    setCurrentPage(0);
  }, [selectedTopic]);

  const goToPage = useCallback((direction: 'next' | 'prev') => {
    if (isFlipping) return;
    const maxPage = filteredNotes.length - 1;
    if (direction === 'next' && currentPage >= maxPage) return;
    if (direction === 'prev' && currentPage <= 0) return;

    setFlipDirection(direction);
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentPage(p => direction === 'next' ? p + 1 : p - 1);
      setIsFlipping(false);
    }, 600);
  }, [isFlipping, currentPage, filteredNotes.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goToPage('next');
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') goToPage('prev');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goToPage]);

  const currentNote = filteredNotes[currentPage];
  const prevNote = currentPage > 0 ? filteredNotes[currentPage - 1] : null;
  const nextNote = currentPage < filteredNotes.length - 1 ? filteredNotes[currentPage + 1] : null;

  if (!currentNote) {
    return (
      <div className="page-wrapper">
        <div className="notes-header animate-in">
          <span className="section-tag">// personal notebook</span>
          <h1 className="notes-title">Handwritten Notes</h1>
          <p className="notes-subtitle">No notes found for this filter.</p>
        </div>
      </div>
    );
  }

  const renderNoteContent = (note: Note & { topicTitle: string; topicColor: string }) => (
    <div className="flip-page__inner">
      <div className="flip-page__holes">
        <span /><span /><span />
      </div>
      <div className="flip-page__margin" />
      <div className="flip-page__content">
        <div className="flip-page__header">
          <span className="flip-page__badge" style={{ background: note.topicColor }}>
            {note.topicTitle}
          </span>
          <span className="flip-page__category">{note.category}</span>
        </div>
        <h2 className="flip-page__title">{note.title}</h2>
        <div className="flip-page__body">
          {note.content.split('\n').map((line, j) => {
            if (line.startsWith('```')) return null;
            const isCode = line.startsWith('  ') || line.startsWith('\t');
            return (
              <p key={j} className={isCode ? 'flip-page__code-line' : 'flip-page__text-line'}>
                {line || '\u00A0'}
              </p>
            );
          })}
        </div>
        <div className="flip-page__doodle">&#10039;</div>
      </div>
    </div>
  );

  return (
    <div className="page-wrapper">
      <div className="notes-header animate-in">
        <span className="section-tag">// personal notebook</span>
        <h1 className="notes-title">Handwritten Notes</h1>
        <p className="notes-subtitle">
          Flip through your study notes. Use arrow keys or buttons to turn pages.
        </p>
      </div>

      {/* Topic filter pills */}
      <div className="notes-filters animate-in animate-in-delay-1">
        <button
          className={`notes-filter ${selectedTopic === 'all' ? 'notes-filter--active' : ''}`}
          onClick={() => setSelectedTopic('all')}
        >
          All Notes
        </button>
        {topics.map(t => (
          <button
            key={t.id}
            className={`notes-filter ${selectedTopic === t.title ? 'notes-filter--active' : ''}`}
            onClick={() => setSelectedTopic(t.title)}
            style={{ '--filter-color': t.color } as CSSProperties}
          >
            {t.title}
          </button>
        ))}
      </div>

      {/* Page counter */}
      <div className="notes-page-info animate-in animate-in-delay-2">
        <span className="notes-page-counter">
          Page {currentPage + 1} of {filteredNotes.length}
        </span>
      </div>

      {/* 3D Book */}
      <div className="flip-book-wrapper animate-in animate-in-delay-2" ref={bookRef}>
        <div className="flip-book">
          <div className="flip-book__spine" />

          {/* Current page */}
          <div className={`flip-page ${isFlipping ? `flip-page--flipping-${flipDirection}` : ''}`}>
            {renderNoteContent(currentNote)}
          </div>

          {/* Preview of next page (visible behind current during flip) */}
          {isFlipping && flipDirection === 'next' && nextNote && (
            <div className="flip-page flip-page--underneath">
              {renderNoteContent(nextNote)}
            </div>
          )}
          {isFlipping && flipDirection === 'prev' && prevNote && (
            <div className="flip-page flip-page--underneath-prev">
              {renderNoteContent(prevNote)}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flip-nav">
          <button
            className="flip-nav__btn"
            onClick={() => goToPage('prev')}
            disabled={currentPage === 0 || isFlipping}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M12 4l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Previous
          </button>

          <div className="flip-nav__dots">
            {filteredNotes.slice(
              Math.max(0, currentPage - 3),
              Math.min(filteredNotes.length, currentPage + 4)
            ).map((_, i) => {
              const actualIndex = Math.max(0, currentPage - 3) + i;
              return (
                <button
                  key={actualIndex}
                  className={`flip-nav__dot ${actualIndex === currentPage ? 'flip-nav__dot--active' : ''}`}
                  onClick={() => {
                    if (!isFlipping && actualIndex !== currentPage) {
                      setCurrentPage(actualIndex);
                    }
                  }}
                />
              );
            })}
          </div>

          <button
            className="flip-nav__btn"
            onClick={() => goToPage('next')}
            disabled={currentPage >= filteredNotes.length - 1 || isFlipping}
          >
            Next
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M8 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        .notes-title {
          font-family: var(--font-handwritten);
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 8px;
        }
        .notes-subtitle {
          color: var(--text-secondary);
          font-size: 1rem;
          margin-bottom: 32px;
        }

        /* Filters */
        .notes-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 24px;
        }
        .notes-filter {
          padding: 8px 18px;
          border-radius: 20px;
          border: 1px solid rgba(0,0,0,0.08);
          background: var(--bg-card);
          color: var(--text-secondary);
          font-size: 0.85rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          font-family: var(--font-body);
        }
        .notes-filter:hover {
          background: var(--bg-elevated);
          border-color: rgba(0,0,0,0.15);
          color: var(--text-primary);
        }
        .notes-filter--active {
          background: var(--amber);
          color: var(--text-on-accent);
          border-color: var(--amber);
          font-weight: 600;
        }
        .notes-filter--active:hover {
          background: var(--amber-bright);
          color: var(--text-on-accent);
        }

        /* Page info */
        .notes-page-info {
          text-align: center;
          margin-bottom: 20px;
        }
        .notes-page-counter {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-muted);
          padding: 4px 16px;
          background: var(--bg-card);
          border-radius: 20px;
          border: var(--border-subtle);
        }

        /* 3D Flip Book */
        .flip-book-wrapper {
          perspective: 2000px;
          max-width: 800px;
          margin: 0 auto;
        }
        .flip-book {
          position: relative;
          display: flex;
          transform-style: preserve-3d;
        }
        .flip-book__spine {
          width: 24px;
          flex-shrink: 0;
          background: linear-gradient(90deg, #3d3425 0%, #55432d 40%, #3d3425 100%);
          border-radius: 12px 0 0 12px;
          box-shadow: inset -2px 0 8px rgba(0,0,0,0.3);
          position: relative;
          z-index: 5;
        }
        .flip-book__spine::before {
          content: '';
          position: absolute;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          width: 4px;
          height: calc(100% - 40px);
          background: repeating-linear-gradient(to bottom, #2d2418, #2d2418 8px, transparent 8px, transparent 12px);
          border-radius: 2px;
        }

        /* Flip Page */
        .flip-page {
          flex: 1;
          position: relative;
          transform-origin: left center;
          transform-style: preserve-3d;
          transition: transform 0.6s cubic-bezier(0.645, 0.045, 0.355, 1.000);
          z-index: 2;
          backface-visibility: hidden;
        }
        .flip-page--flipping-next {
          animation: flipNext 0.6s cubic-bezier(0.645, 0.045, 0.355, 1.000) forwards;
        }
        .flip-page--flipping-prev {
          animation: flipPrevRestore 0.6s cubic-bezier(0.645, 0.045, 0.355, 1.000) forwards;
        }
        .flip-page--underneath {
          position: absolute;
          top: 0;
          left: 24px;
          right: 0;
          z-index: 1;
        }
        .flip-page--underneath-prev {
          position: absolute;
          top: 0;
          left: 24px;
          right: 0;
          z-index: 3;
          transform-origin: left center;
          animation: flipPrevIn 0.6s cubic-bezier(0.645, 0.045, 0.355, 1.000) forwards;
        }

        @keyframes flipNext {
          0% { transform: rotateY(0deg); }
          100% { transform: rotateY(-90deg); opacity: 0.5; }
        }
        @keyframes flipPrevRestore {
          0% { transform: rotateY(0deg); }
          50% { transform: rotateY(3deg); }
          100% { transform: rotateY(0deg); }
        }
        @keyframes flipPrevIn {
          0% { transform: rotateY(-90deg); opacity: 0.5; }
          100% { transform: rotateY(0deg); opacity: 1; }
        }

        /* Page inner styling */
        .flip-page__inner {
          position: relative;
          background: var(--notebook-bg);
          padding: 36px 36px 36px 76px;
          min-height: 500px;
          border-radius: 0 12px 12px 0;
          background-image: repeating-linear-gradient(
            transparent, transparent 31px,
            var(--notebook-line) 31px, var(--notebook-line) 32px
          );
          background-position: 0 24px;
          box-shadow:
            2px 2px 10px rgba(0,0,0,0.15),
            inset -2px 0 8px rgba(0,0,0,0.03),
            4px 4px 0 -1px #f5edd6,
            5px 5px 0 -1px #d4c8b0,
            7px 7px 0 -2px #ece4d0,
            8px 8px 0 -2px #c8b89a;
        }

        /* Holes */
        .flip-page__holes {
          position: absolute;
          left: 18px;
          top: 0;
          bottom: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-evenly;
          padding: 40px 0;
        }
        .flip-page__holes span {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: var(--bg-primary);
          border: 2px solid #c8b89a;
          box-shadow: inset 0 1px 3px rgba(0,0,0,0.2);
        }

        /* Margin line */
        .flip-page__margin {
          position: absolute;
          left: 62px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: var(--notebook-margin);
          opacity: 0.4;
        }

        /* Content */
        .flip-page__content {
          position: relative;
        }
        .flip-page__header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }
        .flip-page__badge {
          font-size: 0.65rem;
          font-weight: 700;
          color: white;
          padding: 3px 12px;
          border-radius: 10px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-family: var(--font-body);
        }
        .flip-page__category {
          font-family: var(--font-handwritten);
          font-size: 1rem;
          color: var(--ink-red);
          font-style: italic;
        }
        .flip-page__title {
          font-family: var(--font-handwritten);
          font-size: 2rem;
          font-weight: 700;
          color: var(--ink-blue);
          margin-bottom: 20px;
          border-bottom: 2px solid var(--ink-blue);
          display: inline-block;
          padding-bottom: 4px;
          line-height: 1.4;
        }
        .flip-page__body {
          position: relative;
        }
        .flip-page__text-line {
          font-family: var(--font-handwritten);
          font-size: 1.2rem;
          line-height: 2;
          color: var(--notebook-text);
          min-height: 32px;
        }
        .flip-page__code-line {
          font-family: var(--font-mono);
          font-size: 0.82rem;
          line-height: 2;
          color: #444;
          padding-left: 12px;
          border-left: 3px solid var(--ink-blue);
          background: rgba(0,0,0,0.04);
          margin: 2px 0;
          border-radius: 0 4px 4px 0;
        }
        .flip-page__doodle {
          position: absolute;
          top: 16px;
          right: 16px;
          color: var(--notebook-margin);
          opacity: 0.3;
          font-size: 1.8rem;
          animation: scribble 3s infinite;
        }

        /* Navigation */
        .flip-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 24px;
          margin-top: 32px;
          padding: 16px;
        }
        .flip-nav__btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: var(--bg-card);
          border: var(--border-subtle);
          border-radius: 10px;
          color: var(--text-secondary);
          font-family: var(--font-body);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }
        .flip-nav__btn:hover:not(:disabled) {
          background: var(--bg-elevated);
          color: var(--text-primary);
          border-color: rgba(0,0,0,0.15);
        }
        .flip-nav__btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }
        .flip-nav__dots {
          display: flex;
          gap: 6px;
          align-items: center;
        }
        .flip-nav__dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          border: none;
          background: var(--bg-hover);
          cursor: pointer;
          transition: all 0.2s;
          padding: 0;
        }
        .flip-nav__dot:hover {
          background: var(--text-muted);
        }
        .flip-nav__dot--active {
          background: var(--amber);
          transform: scale(1.3);
        }

        @media (max-width: 768px) {
          .flip-book__spine { display: none; }
          .flip-page__inner {
            padding: 24px 20px 24px 56px;
            min-height: 400px;
          }
          .flip-page__margin { left: 44px; }
          .flip-page__holes { left: 10px; }
          .flip-page--underneath,
          .flip-page--underneath-prev {
            left: 0;
          }
          .flip-nav {
            gap: 12px;
          }
          .flip-nav__btn {
            padding: 8px 14px;
            font-size: 0.82rem;
          }
        }
      `}</style>
    </div>
  );
}
