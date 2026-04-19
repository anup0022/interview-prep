import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';

const NAV_LINKS = [
  { to: '/', label: 'Home', icon: '~' },
  { to: '/notes', label: 'Notes', icon: '#' },
  { to: '/questions', label: 'Questions', icon: '?' },
  { to: '/interview', label: 'Mock Interview', icon: '>' },
];

export default function Navbar() {
  const { user, logout, isLoggedIn } = useAuth();
  const { getTotalProgress } = useProgress();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const progress = getTotalProgress();

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">{'{'}</span>
          <span className="navbar__logo-text">DevPrep</span>
          <span className="navbar__logo-icon">{'}'}</span>
        </Link>

        <div className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          {NAV_LINKS.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar__link ${location.pathname === link.to ? 'navbar__link--active' : ''}`}
            >
              <span className="navbar__link-icon">{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="navbar__right">
          {progress > 0 && (
            <div className="navbar__progress" title={`${progress}% complete`}>
              <div className="navbar__progress-bar">
                <div
                  className="navbar__progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="navbar__progress-text">{progress}%</span>
            </div>
          )}

          {isLoggedIn ? (
            <div className="navbar__user">
              <div className="navbar__avatar">{user?.avatar}</div>
              <span className="navbar__username">{user?.name}</span>
              <button className="navbar__logout" onClick={logout}>
                logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="navbar__login-btn">
              Login
            </Link>
          )}

          <button
            className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: var(--nav-height);
          z-index: 1000;
          transition: all 0.3s ease;
          background: transparent;
        }
        .navbar--scrolled {
          background: rgba(248, 249, 250, 0.92);
          backdrop-filter: blur(20px);
          border-bottom: var(--border-subtle);
        }
        .navbar__inner {
          max-width: 1280px;
          margin: 0 auto;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
        }
        .navbar__logo {
          display: flex;
          align-items: center;
          gap: 4px;
          text-decoration: none;
          font-family: var(--font-mono);
          font-weight: 600;
          font-size: 1.25rem;
        }
        .navbar__logo-icon {
          color: var(--amber);
          font-weight: 400;
        }
        .navbar__logo-text {
          color: var(--text-primary);
          letter-spacing: -0.5px;
        }
        .navbar__links {
          display: flex;
          gap: 8px;
        }
        .navbar__link {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border-radius: 8px;
          color: var(--text-secondary);
          font-size: 0.9rem;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .navbar__link:hover {
          color: var(--text-primary);
          background: var(--bg-hover);
        }
        .navbar__link--active {
          color: var(--amber);
          background: var(--amber-glow);
        }
        .navbar__link-icon {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          opacity: 0.5;
        }
        .navbar__right {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .navbar__progress {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .navbar__progress-bar {
          width: 80px;
          height: 4px;
          background: var(--bg-hover);
          border-radius: 2px;
          overflow: hidden;
        }
        .navbar__progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--amber), var(--green));
          border-radius: 2px;
          transition: width 0.5s ease;
        }
        .navbar__progress-text {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .navbar__user {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .navbar__avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--amber), var(--purple));
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.85rem;
          color: var(--text-on-accent);
        }
        .navbar__username {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-weight: 500;
        }
        .navbar__logout {
          background: none;
          border: none;
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: 0.75rem;
          cursor: pointer;
          padding: 4px 8px;
          border-radius: 4px;
          transition: all 0.2s;
        }
        .navbar__logout:hover {
          color: var(--red);
          background: var(--red-glow);
        }
        .navbar__login-btn {
          padding: 8px 20px;
          border-radius: 8px;
          background: linear-gradient(135deg, var(--amber), #c8903f);
          color: var(--text-on-accent);
          font-weight: 600;
          font-size: 0.85rem;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .navbar__login-btn:hover {
          transform: translateY(-1px);
          box-shadow: var(--shadow-glow);
          color: var(--text-on-accent);
        }
        .navbar__hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
        }
        .navbar__hamburger span {
          width: 22px;
          height: 2px;
          background: var(--text-secondary);
          border-radius: 1px;
          transition: all 0.3s ease;
        }
        .navbar__hamburger--open span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }
        .navbar__hamburger--open span:nth-child(2) {
          opacity: 0;
        }
        .navbar__hamburger--open span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }
        @media (max-width: 768px) {
          .navbar__hamburger {
            display: flex;
          }
          .navbar__links {
            position: fixed;
            top: var(--nav-height);
            left: 0;
            right: 0;
            flex-direction: column;
            background: rgba(248, 249, 250, 0.96);
            backdrop-filter: blur(20px);
            padding: 16px;
            gap: 4px;
            border-bottom: var(--border-subtle);
            transform: translateY(-100%);
            opacity: 0;
            pointer-events: none;
            transition: all 0.3s ease;
          }
          .navbar__links--open {
            transform: translateY(0);
            opacity: 1;
            pointer-events: auto;
          }
          .navbar__username, .navbar__progress {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
}
