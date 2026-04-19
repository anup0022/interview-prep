import { Link } from 'react-router-dom';
import { topics } from '../data/topics';
import { useProgress } from '../context/ProgressContext';
import { useAuth } from '../context/AuthContext';
import { useBookmarks } from '../context/BookmarkContext';

export default function Home() {
  const { getTopicProgress } = useProgress();
  const { isLoggedIn, user } = useAuth();
  const { isBookmarked, getBookmark } = useBookmarks();

  return (
    <div className="page-wrapper">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero__grid-bg" />
        <div className="hero__content">
          <div className="hero__badge animate-in">
            <span className="hero__badge-dot" />
            Interview Prep Kit 2025
          </div>
          <h1 className="hero__title animate-in animate-in-delay-1">
            Master Your
            <br />
            <span className="hero__title-accent">Technical Interview</span>
          </h1>
          <p className="hero__subtitle animate-in animate-in-delay-2">
            Handwritten notes. Curated videos. Mock coding interviews.
            <br />
            Everything you need to land your dream job.
          </p>
          <div className="hero__actions animate-in animate-in-delay-3">
            <Link to={isLoggedIn ? '/interview' : '/login'} className="hero__btn hero__btn--primary">
              {isLoggedIn ? 'Start Mock Interview' : 'Get Started'}
            </Link>
            <a href="#topics" className="hero__btn hero__btn--secondary">
              Explore Topics
            </a>
          </div>
          {isLoggedIn && (
            <p className="hero__welcome animate-in animate-in-delay-4">
              Welcome back, <span>{user?.name}</span>
            </p>
          )}
        </div>

        {/* Floating terminal decoration */}
        <div className="hero__terminal animate-in animate-in-delay-4">
          <div className="hero__terminal-header">
            <span className="hero__terminal-dot hero__terminal-dot--red" />
            <span className="hero__terminal-dot hero__terminal-dot--yellow" />
            <span className="hero__terminal-dot hero__terminal-dot--green" />
            <span className="hero__terminal-title">devprep.sh</span>
          </div>
          <div className="hero__terminal-body">
            <p><span className="t-green">$</span> devprep --status</p>
            <p className="t-muted">Loading your journey...</p>
            <p>&nbsp;</p>
            <p><span className="t-amber">TypeScript</span> .... ready</p>
            <p><span className="t-red">Testing</span> ....... ready</p>
            <p><span className="t-yellow">DSA</span> ........... ready</p>
            <p><span className="t-purple">System Design</span>  ready</p>
            <p><span className="t-green2">Backend</span> ...... ready</p>
            <p><span className="t-blue">Cloud</span> ......... ready</p>
            <p>&nbsp;</p>
            <p><span className="t-green">$</span> <span className="t-cursor">_</span></p>
          </div>
        </div>
      </section>

      {/* Topic Cards */}
      <section id="topics" className="topics-section">
        <div className="section-header animate-in">
          <span className="section-tag">// study tracks</span>
          <h2 className="section-title">Choose Your Path</h2>
          <p className="section-desc">Eight essential domains. Master each one to become interview-ready.</p>
        </div>

        <div className="topics-grid">
          {topics.map((topic, i) => {
            const completed = getTopicProgress(topic.id);
            const total = topic.subtopics.length;
            const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
            const bookmarked = isBookmarked(topic.id);
            const bookmark = getBookmark(topic.id);

            return (
              <Link
                to={`/topic/${topic.id}`}
                key={topic.id}
                className={`topic-card animate-in animate-in-delay-${i + 1}`}
                style={{ '--topic-color': topic.color, '--topic-accent': topic.accentColor } as Record<string, string>}
              >
                {bookmarked && (
                  <div className="topic-card__bookmark">
                    <span className="topic-card__bookmark-star">{'\u2605'}</span>
                    {bookmark?.targetDate && (
                      <span className="topic-card__bookmark-date">
                        {new Date(bookmark.targetDate).toLocaleDateString()}
                      </span>
                    )}
                    {bookmark?.completed && (
                      <span className="topic-card__bookmark-done">Done</span>
                    )}
                  </div>
                )}
                <div className="topic-card__icon-wrap">
                  <span className="topic-card__icon">{topic.icon}</span>
                </div>
                <h3 className="topic-card__title">{topic.title}</h3>
                <p className="topic-card__desc">{topic.description}</p>
                <div className="topic-card__meta">
                  <span>{topic.subtopics.length} modules</span>
                  <span>{topic.videos.length} videos</span>
                  <span>{topic.questions.length} Q&A</span>
                </div>
                <div className="topic-card__progress">
                  <div className="topic-card__progress-bar">
                    <div
                      className="topic-card__progress-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="topic-card__progress-text">{pct}%</span>
                </div>
                <div className="topic-card__arrow">&#8594;</div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header animate-in">
          <span className="section-tag">// why DevPrep</span>
          <h2 className="section-title">Built Different</h2>
        </div>
        <div className="features-grid">
          {[
            { icon: '&#9998;', title: 'Handwritten Notes', desc: 'Study from beautiful hand-crafted notes that feel like your personal notebook' },
            { icon: '&#9654;', title: 'Curated Videos', desc: 'Best-in-class YouTube content organized by topic and difficulty' },
            { icon: '&#9000;', title: 'Live Code Editor', desc: 'Write, run, and submit code right in your browser during mock interviews' },
            { icon: '&#9745;', title: 'Progress Tracking', desc: 'Track what you have studied with persistent progress across sessions' },
          ].map((feat, i) => (
            <div key={i} className={`feature-card animate-in animate-in-delay-${i + 1}`}>
              <div className="feature-card__icon" dangerouslySetInnerHTML={{ __html: feat.icon }} />
              <h3>{feat.title}</h3>
              <p>{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        /* Hero */
        .hero {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 60px;
          min-height: calc(100vh - var(--nav-height) - 80px);
          padding: 40px 0;
        }
        .hero__grid-bg {
          position: absolute;
          top: -100px;
          left: -200px;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle at center, var(--amber-glow) 0%, transparent 70%);
          pointer-events: none;
          z-index: -1;
        }
        .hero__content {
          flex: 1;
          max-width: 600px;
        }
        .hero__badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 16px;
          background: var(--bg-elevated);
          border: var(--border-subtle);
          border-radius: 20px;
          font-size: 0.8rem;
          color: var(--text-secondary);
          font-family: var(--font-mono);
          margin-bottom: 24px;
        }
        .hero__badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--green);
          animation: pulse 2s infinite;
        }
        .hero__title {
          font-family: var(--font-display);
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -1px;
          margin-bottom: 20px;
        }
        .hero__title-accent {
          background: linear-gradient(135deg, var(--amber), var(--amber-bright), #e8c97a);
          background-size: 200% 200%;
          animation: gradientMove 4s ease infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero__subtitle {
          font-size: 1.1rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 32px;
        }
        .hero__actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        .hero__btn {
          padding: 14px 32px;
          border-radius: 10px;
          font-weight: 600;
          font-size: 0.95rem;
          text-decoration: none;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .hero__btn--primary {
          background: linear-gradient(135deg, var(--amber), #c8903f);
          color: var(--text-on-accent);
          box-shadow: 0 4px 15px rgba(212, 160, 83, 0.3);
        }
        .hero__btn--primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(212, 160, 83, 0.4);
          color: var(--text-on-accent);
        }
        .hero__btn--secondary {
          background: var(--bg-elevated);
          color: var(--text-primary);
          border: var(--border-subtle);
        }
        .hero__btn--secondary:hover {
          background: var(--bg-hover);
          border-color: rgba(255, 255, 255, 0.1);
          color: var(--text-primary);
        }
        .hero__welcome {
          margin-top: 20px;
          font-family: var(--font-handwritten);
          font-size: 1.3rem;
          color: var(--text-muted);
        }
        .hero__welcome span {
          color: var(--amber);
        }

        /* Terminal decoration */
        .hero__terminal {
          flex-shrink: 0;
          width: 340px;
          background: #ecedf0;
          border: 1px solid rgba(0,0,0,0.12);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          animation: float 6s ease-in-out infinite;
        }
        .hero__terminal-header {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px;
          background: rgba(0,0,0,0.06);
          border-bottom: 1px solid rgba(0,0,0,0.1);
        }
        .hero__terminal-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        .hero__terminal-dot--red { background: #ff5f57; }
        .hero__terminal-dot--yellow { background: #ffbd2e; }
        .hero__terminal-dot--green { background: #28c840; }
        .hero__terminal-title {
          margin-left: 8px;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .hero__terminal-body {
          padding: 16px;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          line-height: 1.8;
          color: var(--text-secondary);
        }
        .hero__terminal-body .t-green { color: #28c840; }
        .hero__terminal-body .t-green2 { color: #68a063; }
        .hero__terminal-body .t-amber { color: var(--amber); }
        .hero__terminal-body .t-red { color: #e5545a; }
        .hero__terminal-body .t-yellow { color: #f0a500; }
        .hero__terminal-body .t-purple { color: #8b5cf6; }
        .hero__terminal-body .t-blue { color: #0ea5e9; }
        .hero__terminal-body .t-muted { color: var(--text-muted); }
        .hero__terminal-body .t-cursor {
          animation: pulse 1s infinite;
          color: var(--amber);
        }

        /* Topics section */
        .topics-section {
          padding: 80px 0 60px;
        }
        .section-header {
          margin-bottom: 48px;
        }
        .section-tag {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 12px;
          letter-spacing: 1px;
        }
        .section-title {
          font-family: var(--font-display);
          font-size: clamp(1.8rem, 3vw, 2.5rem);
          font-weight: 700;
          margin-bottom: 12px;
        }
        .section-desc {
          color: var(--text-secondary);
          font-size: 1rem;
        }

        /* Topic cards grid */
        .topics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 20px;
        }
        .topic-card {
          position: relative;
          display: flex;
          flex-direction: column;
          padding: 28px;
          background: var(--bg-card);
          border: var(--border-subtle);
          border-radius: 16px;
          text-decoration: none;
          color: var(--text-primary);
          transition: all 0.3s ease;
          overflow: hidden;
        }
        .topic-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--topic-color);
          opacity: 0.7;
          transition: opacity 0.3s;
        }
        .topic-card:hover {
          transform: translateY(-4px);
          border-color: rgba(0,0,0,0.1);
          box-shadow: var(--shadow-md), 0 0 40px color-mix(in srgb, var(--topic-color) 15%, transparent);
          color: var(--text-primary);
        }
        .topic-card:hover::before {
          opacity: 1;
        }
        .topic-card__icon-wrap {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: color-mix(in srgb, var(--topic-color) 15%, transparent);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
        }
        .topic-card__icon {
          font-family: var(--font-mono);
          font-size: 1rem;
          font-weight: 700;
          color: var(--topic-color);
        }
        .topic-card__title {
          font-family: var(--font-display);
          font-size: 1.4rem;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .topic-card__desc {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 16px;
          flex: 1;
        }
        .topic-card__meta {
          display: flex;
          gap: 16px;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--text-muted);
          margin-bottom: 16px;
        }
        .topic-card__progress {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .topic-card__progress-bar {
          flex: 1;
          height: 4px;
          background: var(--bg-hover);
          border-radius: 2px;
          overflow: hidden;
        }
        .topic-card__progress-fill {
          height: 100%;
          background: var(--topic-color);
          border-radius: 2px;
          transition: width 0.5s ease;
        }
        .topic-card__progress-text {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--text-muted);
          min-width: 30px;
          text-align: right;
        }
        .topic-card__arrow {
          position: absolute;
          top: 28px;
          right: 24px;
          font-size: 1.2rem;
          color: var(--text-muted);
          transition: all 0.3s ease;
          opacity: 0;
          transform: translateX(-8px);
        }
        .topic-card:hover .topic-card__arrow {
          opacity: 1;
          transform: translateX(0);
        }
        .topic-card__bookmark {
          position: absolute;
          top: 12px;
          right: 12px;
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 3px 10px;
          background: rgba(212,160,83,0.12);
          border: 1px solid rgba(212,160,83,0.25);
          border-radius: 8px;
          font-family: var(--font-mono);
          font-size: 0.68rem;
          z-index: 2;
        }
        .topic-card__bookmark-star {
          color: var(--amber);
          font-size: 0.9rem;
        }
        .topic-card__bookmark-date {
          color: var(--text-muted);
        }
        .topic-card__bookmark-done {
          color: #4a9e7d;
          font-weight: 600;
        }

        /* Features */
        .features-section {
          padding: 60px 0 80px;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 16px;
        }
        .feature-card {
          padding: 28px;
          background: var(--bg-card);
          border: var(--border-subtle);
          border-radius: 14px;
          transition: all 0.3s;
        }
        .feature-card:hover {
          border-color: rgba(0,0,0,0.1);
          background: var(--bg-elevated);
        }
        .feature-card__icon {
          font-size: 1.5rem;
          margin-bottom: 16px;
        }
        .feature-card h3 {
          font-family: var(--font-display);
          font-size: 1.15rem;
          font-weight: 600;
          margin-bottom: 8px;
        }
        .feature-card p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        @media (max-width: 900px) {
          .hero {
            flex-direction: column;
            text-align: center;
            gap: 40px;
          }
          .hero__content { max-width: 100%; }
          .hero__actions { justify-content: center; }
          .hero__terminal { width: 100%; max-width: 380px; }
          .topics-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
