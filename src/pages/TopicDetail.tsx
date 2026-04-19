import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { topics } from '../data/topics';
import { useProgress } from '../context/ProgressContext';
import { useBookmarks } from '../context/BookmarkContext';

export default function TopicDetail() {
  const { topicId } = useParams<{ topicId: string }>();
  const topic = topics.find(t => t.id === topicId);
  const { progress, toggleSubtopic, getTopicProgress } = useProgress();
  const { isBookmarked, addBookmark, removeBookmark, getBookmark, setTargetDate, markComplete } = useBookmarks();
  const [activeTab, setActiveTab] = useState<'modules' | 'videos' | 'notes' | 'qa'>('modules');
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [expandedQ, setExpandedQ] = useState<string | null>(null);
  const [expandedModule, setExpandedModule] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [datePickerFor, setDatePickerFor] = useState<string | null>(null);

  if (!topic) {
    return (
      <div className="page-wrapper">
        <h1>Topic not found</h1>
        <Link to="/">Go back</Link>
      </div>
    );
  }

  const completed = getTopicProgress(topic.id);
  const total = topic.subtopics.length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const handleToggleBookmark = (subtopicId?: string) => {
    if (isBookmarked(topic.id, subtopicId)) {
      removeBookmark(topic.id, subtopicId);
    } else {
      addBookmark(topic.id, subtopicId);
    }
  };

  const topicBookmarked = isBookmarked(topic.id);
  const topicBookmark = getBookmark(topic.id);

  return (
    <div className="page-wrapper">
      {/* Breadcrumb */}
      <div className="breadcrumb animate-in">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>{topic.title}</span>
      </div>

      {/* Topic Header */}
      <header className="topic-header animate-in animate-in-delay-1" style={{ '--topic-color': topic.color } as Record<string, string>}>
        <div className="topic-header__left">
          <div className="topic-header__icon">{topic.icon}</div>
          <div>
            <h1 className="topic-header__title">{topic.title}</h1>
            <p className="topic-header__desc">{topic.description}</p>
          </div>
        </div>
        <div className="topic-header__actions">
          <button
            className={`bookmark-btn ${topicBookmarked ? 'bookmark-btn--active' : ''}`}
            onClick={() => handleToggleBookmark()}
            title={topicBookmarked ? 'Remove bookmark' : 'Bookmark this topic'}
          >
            {topicBookmarked ? '\u2605' : '\u2606'}
            <span>{topicBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>
          {topicBookmarked && (
            <div className="bookmark-date-row">
              {topicBookmark?.targetDate ? (
                <span className="bookmark-target">
                  Target: {new Date(topicBookmark.targetDate).toLocaleDateString()}
                  <button className="bookmark-date-edit" onClick={() => setDatePickerFor('topic')}>Edit</button>
                </span>
              ) : (
                <button className="bookmark-set-date" onClick={() => setDatePickerFor('topic')}>Set target date</button>
              )}
              {datePickerFor === 'topic' && (
                <input
                  type="date"
                  className="bookmark-date-input"
                  onChange={(e) => { setTargetDate(topic.id, e.target.value); setDatePickerFor(null); }}
                  autoFocus
                  onBlur={() => setDatePickerFor(null)}
                />
              )}
              <button
                className={`bookmark-complete-btn ${topicBookmark?.completed ? 'bookmark-complete-btn--done' : ''}`}
                onClick={() => markComplete(topic.id)}
              >
                {topicBookmark?.completed ? 'Completed!' : 'Mark Complete'}
              </button>
            </div>
          )}
        </div>
        <div className="topic-header__progress">
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="6" />
            <circle
              cx="40" cy="40" r="34" fill="none"
              stroke={topic.color}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 34}`}
              strokeDashoffset={`${2 * Math.PI * 34 * (1 - pct / 100)}`}
              transform="rotate(-90 40 40)"
              style={{ transition: 'stroke-dashoffset 0.5s ease' }}
            />
          </svg>
          <span className="topic-header__pct">{pct}%</span>
        </div>
      </header>

      {/* Tab navigation */}
      <div className="topic-tabs animate-in animate-in-delay-2">
        {(['modules', 'videos', 'notes', 'qa'] as const).map(tab => (
          <button
            key={tab}
            className={`topic-tab ${activeTab === tab ? 'topic-tab--active' : ''}`}
            onClick={() => setActiveTab(tab)}
            style={{ '--topic-color': topic.color } as Record<string, string>}
          >
            {tab === 'qa' ? 'Q & A' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            {tab === 'modules' && <span className="topic-tab__count">{total}</span>}
            {tab === 'videos' && <span className="topic-tab__count">{topic.videos.length}</span>}
            {tab === 'notes' && <span className="topic-tab__count">{topic.notes.length}</span>}
            {tab === 'qa' && <span className="topic-tab__count">{topic.questions.length}</span>}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="topic-content animate-in animate-in-delay-3">
        {activeTab === 'modules' && (
          <div className="modules-list">
            {topic.subtopics.map((sub, i) => {
              const isCompleted = progress[topic.id]?.[sub.id] || false;
              const isExpanded = expandedModule === sub.id;
              const subBookmarked = isBookmarked(topic.id, sub.id);
              return (
                <div key={sub.id} className={`module-card ${isCompleted ? 'module-card--done' : ''} ${isExpanded ? 'module-card--expanded' : ''}`}>
                  <div className="module-card__header">
                    <div
                      className="module-card__info"
                      onClick={() => setExpandedModule(isExpanded ? null : sub.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <span className="module-card__num">#{String(i + 1).padStart(2, '0')}</span>
                      <h3>{sub.title}</h3>
                      <p>{sub.description}</p>
                    </div>
                    <div className="module-card__actions">
                      <button
                        className={`module-bookmark-btn ${subBookmarked ? 'module-bookmark-btn--active' : ''}`}
                        onClick={(e) => { e.stopPropagation(); handleToggleBookmark(sub.id); }}
                        title={subBookmarked ? 'Remove bookmark' : 'Bookmark'}
                      >
                        {subBookmarked ? '\u2605' : '\u2606'}
                      </button>
                      <button
                        className={`module-card__done-btn ${isCompleted ? 'module-card__done-btn--checked' : ''}`}
                        onClick={(e) => { e.stopPropagation(); toggleSubtopic(topic.id, sub.id); }}
                        style={{ '--topic-color': topic.color } as Record<string, string>}
                      >
                        {isCompleted ? 'Done' : 'Mark done'}
                      </button>
                      <button
                        className={`module-card__toggle ${isExpanded ? 'module-card__toggle--open' : ''}`}
                        onClick={() => setExpandedModule(isExpanded ? null : sub.id)}
                        aria-label={isExpanded ? 'Collapse' : 'Expand'}
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Expanded: Step-by-step tutorial content */}
                  {isExpanded && (
                    <div className="module-card__expanded">
                      {sub.steps && sub.steps.length > 0 ? (
                        <div className="tutorial-steps">
                          {sub.steps.map((step, si) => (
                            <div key={si} className="tutorial-step">
                              <div className="tutorial-step__header">
                                <span className="tutorial-step__emoji">{step.emoji}</span>
                                <h4 className="tutorial-step__title">{step.title}</h4>
                              </div>
                              <div className="tutorial-step__content">
                                {step.content.split('\n').map((line, li) => (
                                  <p key={li}>{line}</p>
                                ))}
                              </div>
                              {step.code && (
                                <div className="tutorial-step__code">
                                  <div className="tutorial-step__code-header">
                                    <div className="tutorial-step__code-dots">
                                      <span style={{ background: '#ff5f56' }} />
                                      <span style={{ background: '#ffbd2e' }} />
                                      <span style={{ background: '#27c93f' }} />
                                    </div>
                                    <span className="tutorial-step__code-lang">{step.language || 'code'}</span>
                                    <button
                                      className="tutorial-step__copy-btn"
                                      onClick={() => handleCopyCode(step.code!, `${sub.id}-step-${si}`)}
                                    >
                                      {copiedId === `${sub.id}-step-${si}` ? 'Copied!' : 'Copy'}
                                    </button>
                                  </div>
                                  <pre className="tutorial-step__code-block"><code>{step.code}</code></pre>
                                </div>
                              )}
                              {step.tip && (
                                <div className="tutorial-step__tip">
                                  <span className="tutorial-step__tip-icon">&#128161;</span>
                                  <span>{step.tip}</span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="tutorial-empty">Tutorial content coming soon...</p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'videos' && (
          <div className="videos-section">
            {activeVideo && (
              <div className="video-player">
                <div className="video-player__wrapper">
                  <iframe
                    src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
                    title="Video"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <button className="video-player__close" onClick={() => setActiveVideo(null)}>
                  Close Player
                </button>
              </div>
            )}
            <div className="videos-grid">
              {topic.videos.map(video => (
                <div
                  key={video.id}
                  className={`video-card ${activeVideo === video.youtubeId ? 'video-card--active' : ''}`}
                  onClick={() => setActiveVideo(video.youtubeId)}
                >
                  <div className="video-card__thumb">
                    <img
                      src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                      alt={video.title}
                      loading="lazy"
                    />
                    <div className="video-card__play">&#9654;</div>
                  </div>
                  <div className="video-card__info">
                    <h4>{video.title}</h4>
                    <div className="video-card__meta">
                      <span>{video.channel}</span>
                      <span>{video.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="notes-preview-grid">
            {topic.notes.map(note => (
              <div key={note.id} className="note-preview-card">
                <div className="note-preview-card__notebook">
                  <div className="note-preview-card__margin" />
                  <div className="note-preview-card__content">
                    <span className="note-preview-card__cat">{note.category}</span>
                    <h3>{note.title}</h3>
                    <pre>{note.content}</pre>
                  </div>
                </div>
              </div>
            ))}
            <Link to="/notes" className="notes-see-all">
              View all notes in Notebook &rarr;
            </Link>
          </div>
        )}

        {activeTab === 'qa' && (
          <div className="qa-list">
            {topic.questions.map(q => (
              <div key={q.id} className="qa-item">
                <button
                  className="qa-item__question"
                  onClick={() => setExpandedQ(expandedQ === q.id ? null : q.id)}
                >
                  <span className={`qa-item__diff qa-item__diff--${q.difficulty}`}>{q.difficulty}</span>
                  <span>{q.question}</span>
                  <span className={`qa-item__arrow ${expandedQ === q.id ? 'qa-item__arrow--open' : ''}`}>&#9660;</span>
                </button>
                {expandedQ === q.id && (
                  <div className="qa-item__answer">
                    <div className="qa-item__answer-label">Answer:</div>
                    {q.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 32px;
        }
        .breadcrumb a { color: var(--text-secondary); }
        .breadcrumb a:hover { color: var(--amber); }

        .topic-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 32px;
          background: var(--bg-card);
          border: var(--border-subtle);
          border-radius: 16px;
          margin-bottom: 24px;
          border-top: 3px solid var(--topic-color);
          flex-wrap: wrap;
          gap: 16px;
        }
        .topic-header__left {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .topic-header__icon {
          width: 64px;
          height: 64px;
          border-radius: 16px;
          background: color-mix(in srgb, var(--topic-color) 15%, transparent);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-mono);
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--topic-color);
          flex-shrink: 0;
        }
        .topic-header__title {
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 4px;
        }
        .topic-header__desc {
          color: var(--text-secondary);
          font-size: 0.9rem;
          max-width: 500px;
        }
        .topic-header__actions {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
        }
        .topic-header__progress {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .topic-header__pct {
          position: absolute;
          font-family: var(--font-mono);
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        /* Bookmark styles */
        .bookmark-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          background: var(--bg-elevated);
          border: 1px solid rgba(0,0,0,0.08);
          border-radius: 8px;
          color: var(--text-secondary);
          font-family: var(--font-mono);
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .bookmark-btn:hover {
          border-color: var(--amber);
          color: var(--amber);
        }
        .bookmark-btn--active {
          background: rgba(212,160,83,0.12);
          border-color: var(--amber);
          color: var(--amber);
        }
        .bookmark-date-row {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .bookmark-target {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--text-muted);
        }
        .bookmark-date-edit,
        .bookmark-set-date {
          background: none;
          border: none;
          color: var(--amber);
          font-family: var(--font-mono);
          font-size: 0.72rem;
          cursor: pointer;
          padding: 2px 6px;
        }
        .bookmark-date-edit:hover,
        .bookmark-set-date:hover {
          text-decoration: underline;
        }
        .bookmark-date-input {
          padding: 4px 8px;
          background: var(--bg-elevated);
          border: 1px solid var(--amber);
          border-radius: 6px;
          color: var(--text-primary);
          font-family: var(--font-mono);
          font-size: 0.75rem;
        }
        .bookmark-complete-btn {
          padding: 4px 12px;
          background: var(--bg-elevated);
          border: 1px solid rgba(0,0,0,0.08);
          border-radius: 6px;
          color: var(--text-secondary);
          font-family: var(--font-mono);
          font-size: 0.72rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .bookmark-complete-btn:hover {
          border-color: #4a9e7d;
          color: #4a9e7d;
        }
        .bookmark-complete-btn--done {
          background: rgba(74,158,125,0.15);
          border-color: #4a9e7d;
          color: #4a9e7d;
        }

        /* Tabs */
        .topic-tabs {
          display: flex;
          gap: 4px;
          margin-bottom: 32px;
          padding: 4px;
          background: var(--bg-card);
          border-radius: 12px;
          border: var(--border-subtle);
        }
        .topic-tab {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 20px;
          background: transparent;
          border: none;
          border-radius: 8px;
          color: var(--text-secondary);
          font-family: var(--font-body);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }
        .topic-tab:hover {
          background: var(--bg-hover);
          color: var(--text-primary);
        }
        .topic-tab--active {
          background: var(--bg-elevated);
          color: var(--text-primary);
          box-shadow: var(--shadow-sm);
        }
        .topic-tab__count {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          padding: 2px 7px;
          background: rgba(0,0,0,0.06);
          border-radius: 10px;
          color: var(--text-muted);
        }

        /* Module Cards */
        .modules-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .module-card {
          background: var(--bg-card);
          border: var(--border-subtle);
          border-radius: 14px;
          transition: all 0.3s ease;
          overflow: hidden;
        }
        .module-card:hover {
          border-color: rgba(0,0,0,0.1);
        }
        .module-card--expanded {
          border-color: rgba(0,0,0,0.12);
          box-shadow: var(--shadow-md);
        }
        .module-card--done {
          opacity: 0.75;
        }
        .module-card__header {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px 24px;
        }
        .module-card__info {
          flex: 1;
          min-width: 0;
        }
        .module-card__num {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: var(--text-muted);
          display: block;
          margin-bottom: 2px;
        }
        .module-card__info h3 {
          font-size: 1.05rem;
          font-weight: 600;
          margin-bottom: 3px;
        }
        .module-card__info p {
          font-size: 0.82rem;
          color: var(--text-secondary);
        }
        .module-card__actions {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }
        .module-bookmark-btn {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1.2rem;
          color: var(--text-muted);
          padding: 4px;
          transition: all 0.2s;
        }
        .module-bookmark-btn:hover {
          color: var(--amber);
          transform: scale(1.15);
        }
        .module-bookmark-btn--active {
          color: var(--amber);
        }
        .module-card__done-btn {
          padding: 6px 14px;
          border-radius: 6px;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          background: var(--bg-elevated);
          border: 1px solid rgba(0,0,0,0.08);
          color: var(--text-secondary);
        }
        .module-card__done-btn:hover {
          border-color: var(--topic-color);
          color: var(--topic-color);
        }
        .module-card__done-btn--checked {
          background: rgba(74,158,125,0.15);
          border-color: #4a9e7d;
          color: #4a9e7d;
        }
        .module-card__toggle {
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
          color: var(--text-muted);
          transition: all 0.3s;
          flex-shrink: 0;
        }
        .module-card__toggle:hover {
          background: var(--bg-hover);
          color: var(--text-primary);
        }
        .module-card__toggle--open {
          transform: rotate(180deg);
          color: var(--amber);
        }

        /* Expanded tutorial content */
        .module-card__expanded {
          padding: 0 24px 24px;
          animation: slideDown 0.3s ease-out;
        }
        @keyframes slideDown {
          from { opacity: 0; max-height: 0; transform: translateY(-8px); }
          to { opacity: 1; max-height: 5000px; transform: translateY(0); }
        }
        .tutorial-empty {
          color: var(--text-muted);
          font-style: italic;
          padding: 20px 0;
        }

        /* Tutorial Steps */
        .tutorial-steps {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .tutorial-step {
          border-left: 3px solid rgba(0,0,0,0.09);
          padding-left: 20px;
          transition: border-color 0.3s;
        }
        .tutorial-step:hover {
          border-left-color: var(--amber);
        }
        .tutorial-step__header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }
        .tutorial-step__emoji {
          font-size: 1.4rem;
          line-height: 1;
        }
        .tutorial-step__title {
          font-family: var(--font-display);
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-primary);
        }
        .tutorial-step__content {
          margin-bottom: 12px;
        }
        .tutorial-step__content p {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 4px;
        }
        .tutorial-step__content p:empty {
          margin-bottom: 8px;
        }

        /* Code blocks in steps */
        .tutorial-step__code {
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid rgba(0,0,0,0.12);
          margin-bottom: 12px;
        }
        .tutorial-step__code-header {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 16px;
          background: #e4e5e9;
          border-bottom: 1px solid rgba(0,0,0,0.1);
        }
        .tutorial-step__code-dots {
          display: flex;
          gap: 6px;
        }
        .tutorial-step__code-dots span {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        .tutorial-step__code-lang {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--text-muted);
          flex: 1;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .tutorial-step__copy-btn {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          padding: 4px 12px;
          border-radius: 6px;
          border: 1px solid rgba(0,0,0,0.12);
          background: rgba(0,0,0,0.06);
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 0.2s;
        }
        .tutorial-step__copy-btn:hover {
          background: rgba(0,0,0,0.1);
          color: var(--text-primary);
          border-color: rgba(0,0,0,0.22);
        }
        .tutorial-step__code-block {
          padding: 20px;
          background: #f4f5f7;
          overflow-x: auto;
          margin: 0;
        }
        .tutorial-step__code-block code {
          font-family: var(--font-mono);
          font-size: 0.82rem;
          line-height: 1.7;
          color: #383a42;
          background: none;
          padding: 0;
          tab-size: 2;
        }

        /* Tip callouts */
        .tutorial-step__tip {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 14px 18px;
          background: rgba(212,160,83,0.08);
          border: 1px solid rgba(212,160,83,0.2);
          border-radius: 10px;
          font-size: 0.85rem;
          color: var(--amber);
          line-height: 1.6;
        }
        .tutorial-step__tip-icon {
          font-size: 1.1rem;
          flex-shrink: 0;
          margin-top: 1px;
        }

        /* Videos */
        .video-player {
          margin-bottom: 24px;
        }
        .video-player__wrapper {
          position: relative;
          padding-bottom: 56.25%;
          border-radius: 12px;
          overflow: hidden;
          background: #000;
        }
        .video-player__wrapper iframe {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }
        .video-player__close {
          margin-top: 12px;
          padding: 8px 16px;
          background: var(--bg-elevated);
          border: var(--border-subtle);
          border-radius: 8px;
          color: var(--text-secondary);
          font-family: var(--font-mono);
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .video-player__close:hover {
          background: var(--bg-hover);
          color: var(--text-primary);
        }
        .videos-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 16px;
        }
        .video-card {
          background: var(--bg-card);
          border: var(--border-subtle);
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s;
        }
        .video-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-md);
          border-color: rgba(0,0,0,0.1);
        }
        .video-card--active {
          border-color: var(--amber);
          box-shadow: 0 0 20px var(--amber-glow);
        }
        .video-card__thumb {
          position: relative;
          aspect-ratio: 16/9;
          overflow: hidden;
        }
        .video-card__thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s;
        }
        .video-card:hover .video-card__thumb img {
          transform: scale(1.05);
        }
        .video-card__play {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(0,0,0,0.75);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1rem;
          opacity: 0;
          transition: all 0.3s;
        }
        .video-card:hover .video-card__play {
          opacity: 1;
        }
        .video-card__info {
          padding: 14px 16px;
        }
        .video-card__info h4 {
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 6px;
          line-height: 1.4;
        }
        .video-card__meta {
          display: flex;
          justify-content: space-between;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--text-muted);
        }

        /* Notes preview */
        .notes-preview-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 20px;
        }
        .note-preview-card__notebook {
          position: relative;
          background: var(--notebook-bg);
          border-radius: 4px;
          padding: 24px 24px 24px 60px;
          min-height: 200px;
          box-shadow: var(--shadow-sm);
          background-image: repeating-linear-gradient(
            transparent,
            transparent 27px,
            var(--notebook-line) 27px,
            var(--notebook-line) 28px
          );
          background-position: 0 20px;
        }
        .note-preview-card__margin {
          position: absolute;
          left: 48px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: var(--notebook-margin);
          opacity: 0.5;
        }
        .note-preview-card__content {
          position: relative;
          z-index: 1;
        }
        .note-preview-card__cat {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          color: var(--notebook-margin);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .note-preview-card__content h3 {
          font-family: var(--font-handwritten);
          font-size: 1.5rem;
          color: var(--ink-blue);
          margin: 4px 0 12px;
        }
        .note-preview-card__content pre {
          font-family: var(--font-handwritten);
          font-size: 1rem;
          line-height: 1.75;
          color: var(--notebook-text);
          white-space: pre-wrap;
          word-break: break-word;
        }
        .notes-see-all {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: var(--bg-card);
          border: 2px dashed rgba(0,0,0,0.1);
          border-radius: 12px;
          color: var(--text-secondary);
          font-size: 0.95rem;
          font-weight: 500;
          transition: all 0.2s;
        }
        .notes-see-all:hover {
          border-color: var(--amber);
          color: var(--amber);
        }

        /* Q&A */
        .qa-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .qa-item {
          background: var(--bg-card);
          border: var(--border-subtle);
          border-radius: 12px;
          overflow: hidden;
        }
        .qa-item__question {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 18px 20px;
          background: none;
          border: none;
          color: var(--text-primary);
          font-size: 0.92rem;
          font-weight: 500;
          text-align: left;
          cursor: pointer;
          transition: background 0.2s;
          font-family: var(--font-body);
        }
        .qa-item__question:hover {
          background: var(--bg-elevated);
        }
        .qa-item__diff {
          flex-shrink: 0;
          font-family: var(--font-mono);
          font-size: 0.65rem;
          padding: 3px 8px;
          border-radius: 6px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-weight: 600;
        }
        .qa-item__diff--easy {
          color: #4a9e7d;
          background: rgba(74,158,125,0.15);
        }
        .qa-item__diff--medium {
          color: #f0a500;
          background: rgba(240,165,0,0.15);
        }
        .qa-item__diff--hard {
          color: #e5545a;
          background: rgba(229,84,90,0.15);
        }
        .qa-item__arrow {
          margin-left: auto;
          font-size: 0.7rem;
          color: var(--text-muted);
          transition: transform 0.2s;
          flex-shrink: 0;
        }
        .qa-item__arrow--open {
          transform: rotate(180deg);
        }
        .qa-item__answer {
          padding: 0 20px 18px 20px;
          margin-left: 80px;
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.7;
          border-top: 1px solid rgba(0,0,0,0.04);
          padding-top: 14px;
        }
        .qa-item__answer-label {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--green);
          margin-bottom: 6px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        @media (max-width: 768px) {
          .topic-header {
            flex-direction: column;
            gap: 20px;
            text-align: center;
          }
          .topic-header__left {
            flex-direction: column;
          }
          .topic-header__actions {
            align-items: center;
          }
          .topic-tabs {
            flex-wrap: wrap;
          }
          .notes-preview-grid {
            grid-template-columns: 1fr;
          }
          .qa-item__answer {
            margin-left: 0;
          }
          .module-card__header {
            padding: 16px;
            flex-wrap: wrap;
          }
          .module-card__expanded {
            padding: 0 16px 16px;
          }
          .module-card__actions {
            width: 100%;
            justify-content: flex-end;
          }
          .tutorial-step {
            padding-left: 12px;
          }
        }
      `}</style>
    </div>
  );
}
