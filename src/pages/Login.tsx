import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSignUp, setIsSignUp] = useState(true);
  const { login, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  if (isLoggedIn) {
    navigate('/');
    return null;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim()) {
      login(name.trim(), email.trim());
      navigate('/');
    }
  };

  return (
    <div className="page-wrapper">
      <div className="login-page">
        <div className="login-page__bg-pattern" />
        <div className="login-card animate-in">
          <div className="login-card__left">
            <div className="login-card__brand">
              <span className="login-card__logo">{'{'}</span>
              DevPrep
              <span className="login-card__logo">{'}'}</span>
            </div>
            <h1 className="login-card__heading">
              {isSignUp ? 'Start Your Journey' : 'Welcome Back'}
            </h1>
            <p className="login-card__tagline">
              Master technical interviews with handcrafted notes,
              curated videos, and mock coding sessions.
            </p>
            <div className="login-card__features">
              <div className="login-card__feature">
                <span>&#9998;</span> Handwritten-style notes
              </div>
              <div className="login-card__feature">
                <span>&#9654;</span> Video learning paths
              </div>
              <div className="login-card__feature">
                <span>&#8811;</span> Mock interview system
              </div>
              <div className="login-card__feature">
                <span>&#9745;</span> Progress tracking
              </div>
            </div>
          </div>

          <div className="login-card__right">
            <form onSubmit={handleSubmit} className="login-form">
              <h2 className="login-form__title">
                {isSignUp ? 'Create Account' : 'Sign In'}
              </h2>

              <div className="login-form__field">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="login-form__field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <button type="submit" className="login-form__submit">
                {isSignUp ? 'Get Started' : 'Sign In'}
              </button>

              <p className="login-form__toggle">
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}
                <button type="button" onClick={() => setIsSignUp(!isSignUp)}>
                  {isSignUp ? 'Sign In' : 'Sign Up'}
                </button>
              </p>

              <p className="login-form__note">
                <em>* This is a demo app. No real authentication. Data is stored locally.</em>
              </p>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .login-page {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: calc(100vh - var(--nav-height) - 100px);
        }
        .login-page__bg-pattern {
          position: absolute;
          top: -150px;
          right: -100px;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, var(--amber-glow), transparent 60%);
          pointer-events: none;
        }
        .login-card {
          display: flex;
          background: var(--bg-card);
          border: var(--border-subtle);
          border-radius: 20px;
          overflow: hidden;
          width: 100%;
          max-width: 900px;
          box-shadow: var(--shadow-lg);
        }
        .login-card__left {
          flex: 1;
          padding: 48px;
          background: linear-gradient(135deg, #e4e5e9 0%, #ecedf0 100%);
          border-right: var(--border-subtle);
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .login-card__brand {
          font-family: var(--font-mono);
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 24px;
        }
        .login-card__logo {
          color: var(--amber);
          font-weight: 400;
        }
        .login-card__heading {
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 12px;
          line-height: 1.2;
        }
        .login-card__tagline {
          color: var(--text-secondary);
          font-size: 0.9rem;
          line-height: 1.6;
          margin-bottom: 32px;
        }
        .login-card__features {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .login-card__feature {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.88rem;
          color: var(--text-secondary);
        }
        .login-card__feature span {
          color: var(--amber);
          font-size: 1rem;
          width: 20px;
          text-align: center;
        }

        .login-card__right {
          flex: 1;
          padding: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .login-form {
          width: 100%;
          max-width: 340px;
        }
        .login-form__title {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 28px;
        }
        .login-form__field {
          margin-bottom: 20px;
        }
        .login-form__field label {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }
        .login-form__field input {
          width: 100%;
          padding: 14px 16px;
          background: var(--bg-elevated);
          border: 1px solid rgba(0,0,0,0.08);
          border-radius: 10px;
          color: var(--text-primary);
          font-family: var(--font-body);
          font-size: 0.95rem;
          outline: none;
          transition: all 0.2s;
        }
        .login-form__field input::placeholder {
          color: var(--text-muted);
        }
        .login-form__field input:focus {
          border-color: var(--amber);
          box-shadow: 0 0 0 3px var(--amber-glow);
        }
        .login-form__submit {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, var(--amber), #c8903f);
          color: var(--text-on-accent);
          border: none;
          border-radius: 10px;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: var(--font-body);
          margin-bottom: 16px;
        }
        .login-form__submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(212,160,83,0.4);
        }
        .login-form__toggle {
          text-align: center;
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .login-form__toggle button {
          background: none;
          border: none;
          color: var(--amber);
          font-weight: 600;
          cursor: pointer;
          font-family: var(--font-body);
          font-size: 0.85rem;
          margin-left: 4px;
        }
        .login-form__toggle button:hover {
          text-decoration: underline;
        }
        .login-form__note {
          margin-top: 20px;
          text-align: center;
          font-size: 0.72rem;
          color: var(--text-muted);
          opacity: 0.7;
        }

        @media (max-width: 768px) {
          .login-card {
            flex-direction: column;
          }
          .login-card__left {
            padding: 32px;
            border-right: none;
            border-bottom: var(--border-subtle);
          }
          .login-card__right {
            padding: 32px;
          }
          .login-card__features {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
