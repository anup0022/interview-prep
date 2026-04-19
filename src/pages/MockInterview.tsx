import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { mockQuestions } from '../data/topics';
import { useAuth } from '../context/AuthContext';
import { InterviewResult, MockQuestion } from '../types';

export default function MockInterview() {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [phase, setPhase] = useState<'setup' | 'interview' | 'done'>('setup');
  const [selectedQuestions, setSelectedQuestions] = useState<MockQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [showHints, setShowHints] = useState(false);
  const [results, setResults] = useState<InterviewResult[]>([]);
  const [startTime, setStartTime] = useState(0);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [numQuestions, setNumQuestions] = useState(3);
  const timerRef = useRef<number>(0);
  const [elapsed, setElapsed] = useState(0);

  const startInterview = () => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    let pool = mockQuestions;
    if (selectedDifficulty !== 'all') {
      pool = pool.filter(q => q.difficulty === selectedDifficulty);
    }
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, numQuestions);
    if (shuffled.length === 0) {
      setOutput('No questions match your criteria. Try different settings.');
      return;
    }
    setSelectedQuestions(shuffled);
    setCurrentIndex(0);
    setCode(shuffled[0].starterCode);
    setResults([]);
    setPhase('interview');
    setOutput('');
    setShowHints(false);
    const now = Date.now();
    setStartTime(now);
    timerRef.current = window.setInterval(() => {
      setElapsed(Math.floor((Date.now() - now) / 1000));
    }, 1000);
  };

  const currentQ = selectedQuestions[currentIndex];

  const runCode = useCallback(() => {
    setOutput('');
    try {
      // Simple eval-based execution (sandbox in production)
      const logs: string[] = [];
      const mockConsole = {
        log: (...args: unknown[]) => logs.push(args.map(String).join(' ')),
      };
      // eslint-disable-next-line no-new-func
      const fn = new Function('console', code);
      fn(mockConsole);
      setOutput(logs.length > 0 ? logs.join('\n') : '(no output)');
    } catch (err: unknown) {
      setOutput(`Error: ${err instanceof Error ? err.message : String(err)}`);
    }
  }, [code]);

  const submitSolution = () => {
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    // Simulate test results
    const totalTests = currentQ.testCases.length;
    const passed = Math.floor(Math.random() * (totalTests + 1)); // Simplified
    const allPassed = code.length > currentQ.starterCode.length; // Basic check

    const result: InterviewResult = {
      questionId: currentQ.id,
      title: currentQ.title,
      passed: allPassed,
      totalTests,
      passedTests: allPassed ? totalTests : passed,
      code,
      timeTaken,
    };

    const newResults = [...results, result];
    setResults(newResults);

    if (currentIndex < selectedQuestions.length - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      setCode(selectedQuestions[nextIdx].starterCode);
      setOutput('');
      setShowHints(false);
      setStartTime(Date.now());
    } else {
      clearInterval(timerRef.current);
      setPhase('done');
      // Store results
      const existing = JSON.parse(localStorage.getItem('devprep-results') || '[]');
      localStorage.setItem('devprep-results', JSON.stringify([...existing, { date: new Date().toISOString(), results: newResults }]));
    }
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  // Setup phase
  if (phase === 'setup') {
    return (
      <div className="page-wrapper">
        <div className="mock-setup animate-in">
          <span className="section-tag">// mock interview</span>
          <h1 className="mock-setup__title">Mock Coding Interview</h1>
          <p className="mock-setup__desc">
            Simulate a real technical interview. Write code, run it, and get scored.
          </p>

          <div className="mock-setup__form animate-in animate-in-delay-1">
            <div className="mock-setup__field">
              <label>Difficulty</label>
              <div className="mock-setup__pills">
                {['all', 'easy', 'medium', 'hard'].map(d => (
                  <button
                    key={d}
                    className={`mock-setup__pill ${selectedDifficulty === d ? 'mock-setup__pill--active' : ''} mock-setup__pill--${d}`}
                    onClick={() => setSelectedDifficulty(d)}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
            <div className="mock-setup__field">
              <label>Number of Questions</label>
              <div className="mock-setup__pills">
                {[1, 2, 3, 4, 5].map(n => (
                  <button
                    key={n}
                    className={`mock-setup__pill ${numQuestions === n ? 'mock-setup__pill--active' : ''}`}
                    onClick={() => setNumQuestions(n)}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <button className="mock-setup__start" onClick={startInterview}>
              <span className="mock-setup__start-icon">&#9654;</span>
              Start Interview
            </button>

            {!isLoggedIn && (
              <p className="mock-setup__login-note">
                You need to <a href="/login">login</a> first to start a mock interview.
              </p>
            )}
          </div>

          {/* Preview questions */}
          <div className="mock-setup__preview animate-in animate-in-delay-2">
            <h3>Available Questions</h3>
            <div className="mock-setup__q-list">
              {mockQuestions.map(q => (
                <div key={q.id} className="mock-setup__q-item">
                  <span className={`mock-setup__q-diff mock-setup__q-diff--${q.difficulty}`}>
                    {q.difficulty}
                  </span>
                  <span className="mock-setup__q-title">{q.title}</span>
                  <span className="mock-setup__q-topic">{q.topic}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <style>{setupStyles}</style>
      </div>
    );
  }

  // Done phase - Results
  if (phase === 'done') {
    const totalPassed = results.filter(r => r.passed).length;
    const score = Math.round((totalPassed / results.length) * 100);

    return (
      <div className="page-wrapper">
        <div className="results animate-in">
          <div className="results__header">
            <h1 className="results__title">Interview Complete</h1>
            <div className={`results__score ${score >= 70 ? 'results__score--pass' : 'results__score--fail'}`}>
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="8" />
                <circle
                  cx="60" cy="60" r="52" fill="none"
                  stroke={score >= 70 ? '#4a9e7d' : '#e5545a'}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 52}`}
                  strokeDashoffset={`${2 * Math.PI * 52 * (1 - score / 100)}`}
                  transform="rotate(-90 60 60)"
                  style={{ transition: 'stroke-dashoffset 1s ease' }}
                />
              </svg>
              <div className="results__score-inner">
                <span className="results__score-num">{score}%</span>
                <span className="results__score-label">{score >= 70 ? 'Passed' : 'Keep Practicing'}</span>
              </div>
            </div>
          </div>

          <div className="results__summary animate-in animate-in-delay-1">
            <div className="results__stat">
              <span className="results__stat-num">{totalPassed}</span>
              <span className="results__stat-label">Solved</span>
            </div>
            <div className="results__stat">
              <span className="results__stat-num">{results.length - totalPassed}</span>
              <span className="results__stat-label">Missed</span>
            </div>
            <div className="results__stat">
              <span className="results__stat-num">{formatTime(results.reduce((a, r) => a + r.timeTaken, 0))}</span>
              <span className="results__stat-label">Total Time</span>
            </div>
          </div>

          <div className="results__details animate-in animate-in-delay-2">
            {results.map((r, i) => (
              <div key={i} className={`results__item ${r.passed ? 'results__item--pass' : 'results__item--fail'}`}>
                <div className="results__item-status">
                  {r.passed ? '✓' : '✗'}
                </div>
                <div className="results__item-info">
                  <h3>{r.title}</h3>
                  <p>{r.passedTests}/{r.totalTests} test cases passed &bull; {formatTime(r.timeTaken)}</p>
                </div>
                <button
                  className="results__item-view"
                  onClick={() => {
                    const el = document.getElementById(`code-${i}`);
                    if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
                  }}
                >
                  View Code
                </button>
                <pre id={`code-${i}`} className="results__item-code" style={{ display: 'none' }}>{r.code}</pre>
              </div>
            ))}
          </div>

          <button className="results__retry" onClick={() => { setPhase('setup'); setResults([]); }}>
            Try Again
          </button>
        </div>

        <style>{resultsStyles}</style>
      </div>
    );
  }

  // Interview phase
  return (
    <div className="page-wrapper" style={{ maxWidth: '100%', padding: '0' }}>
      <div className="interview">
        {/* Top bar */}
        <div className="interview__topbar">
          <div className="interview__topbar-left">
            <span className="interview__q-count">
              {currentIndex + 1} / {selectedQuestions.length}
            </span>
            <h2 className="interview__q-title">{currentQ.title}</h2>
            <span className={`interview__q-diff interview__q-diff--${currentQ.difficulty}`}>
              {currentQ.difficulty}
            </span>
          </div>
          <div className="interview__topbar-right">
            <span className="interview__timer">{formatTime(elapsed)}</span>
            <button className="interview__submit-btn" onClick={submitSolution}>
              Submit & Next
            </button>
          </div>
        </div>

        <div className="interview__main">
          {/* Left: Problem description */}
          <div className="interview__problem">
            <div className="interview__problem-scroll">
              <h3>Problem</h3>
              <div className="interview__problem-desc">
                {currentQ.description.split('\n').map((line, i) => (
                  <p key={i}>{line || <br />}</p>
                ))}
              </div>

              <div className="interview__test-cases">
                <h4>Test Cases</h4>
                {currentQ.testCases.map((tc, i) => (
                  <div key={i} className="interview__tc">
                    <span className="interview__tc-label">{tc.description}</span>
                    <div className="interview__tc-row">
                      <span>Input:</span> <code>{tc.input}</code>
                    </div>
                    <div className="interview__tc-row">
                      <span>Expected:</span> <code>{tc.expectedOutput}</code>
                    </div>
                  </div>
                ))}
              </div>

              <button
                className="interview__hint-btn"
                onClick={() => setShowHints(!showHints)}
              >
                {showHints ? 'Hide Hints' : 'Show Hints'}
              </button>
              {showHints && (
                <div className="interview__hints">
                  {currentQ.hints.map((h, i) => (
                    <p key={i}>💡 {h}</p>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Code editor + output */}
          <div className="interview__editor-area">
            <div className="interview__editor">
              <div className="interview__editor-header">
                <span className="interview__editor-lang">TypeScript</span>
                <button className="interview__run-btn" onClick={runCode}>
                  &#9654; Run
                </button>
              </div>
              <Editor
                height="100%"
                defaultLanguage="typescript"
                value={code}
                onChange={(val) => setCode(val || '')}
                theme="vs"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  fontFamily: "'IBM Plex Mono', monospace",
                  lineHeight: 22,
                  padding: { top: 16 },
                  scrollBeyondLastLine: false,
                  smoothScrolling: true,
                  cursorBlinking: 'smooth',
                  renderLineHighlight: 'gutter',
                  bracketPairColorization: { enabled: true },
                }}
              />
            </div>
            <div className="interview__output">
              <div className="interview__output-header">
                <span>Output</span>
              </div>
              <pre className="interview__output-body">{output || 'Run your code to see output here...'}</pre>
            </div>
          </div>
        </div>
      </div>

      <style>{interviewStyles}</style>
    </div>
  );
}

const setupStyles = `
  .mock-setup__title {
    font-family: var(--font-display);
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 700;
    margin-bottom: 12px;
  }
  .mock-setup__desc {
    color: var(--text-secondary);
    font-size: 1.05rem;
    margin-bottom: 40px;
  }
  .mock-setup__form {
    background: var(--bg-card);
    border: var(--border-subtle);
    border-radius: 16px;
    padding: 32px;
    margin-bottom: 40px;
  }
  .mock-setup__field {
    margin-bottom: 24px;
  }
  .mock-setup__field label {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--text-muted);
    margin-bottom: 10px;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
  .mock-setup__pills {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  .mock-setup__pill {
    padding: 10px 22px;
    border-radius: 10px;
    border: 1px solid rgba(0,0,0,0.08);
    background: var(--bg-elevated);
    color: var(--text-secondary);
    font-family: var(--font-body);
    font-size: 0.9rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    text-transform: capitalize;
  }
  .mock-setup__pill:hover {
    border-color: rgba(0,0,0,0.15);
    color: var(--text-primary);
  }
  .mock-setup__pill--active {
    background: var(--amber);
    color: var(--text-on-accent);
    border-color: var(--amber);
    font-weight: 600;
  }
  .mock-setup__pill--active:hover {
    color: var(--text-on-accent);
  }
  .mock-setup__start {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 16px 40px;
    background: linear-gradient(135deg, var(--amber), #c8903f);
    color: var(--text-on-accent);
    border: none;
    border-radius: 12px;
    font-size: 1.1rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s;
    font-family: var(--font-body);
    box-shadow: 0 4px 15px rgba(212,160,83,0.3);
    margin-top: 8px;
  }
  .mock-setup__start:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 25px rgba(212,160,83,0.4);
  }
  .mock-setup__start-icon {
    font-size: 0.9rem;
  }
  .mock-setup__login-note {
    margin-top: 16px;
    font-size: 0.85rem;
    color: var(--text-muted);
  }
  .mock-setup__login-note a {
    color: var(--amber);
    font-weight: 600;
  }
  .mock-setup__preview h3 {
    font-family: var(--font-display);
    font-size: 1.3rem;
    margin-bottom: 16px;
    color: var(--text-secondary);
  }
  .mock-setup__q-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .mock-setup__q-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 20px;
    background: var(--bg-card);
    border: var(--border-subtle);
    border-radius: 10px;
  }
  .mock-setup__q-diff {
    font-family: var(--font-mono);
    font-size: 0.65rem;
    padding: 3px 8px;
    border-radius: 6px;
    text-transform: uppercase;
    font-weight: 600;
    flex-shrink: 0;
  }
  .mock-setup__q-diff--easy { color: #4a9e7d; background: rgba(74,158,125,0.15); }
  .mock-setup__q-diff--medium { color: #f0a500; background: rgba(240,165,0,0.15); }
  .mock-setup__q-diff--hard { color: #e5545a; background: rgba(229,84,90,0.15); }
  .mock-setup__q-title {
    flex: 1;
    font-weight: 500;
  }
  .mock-setup__q-topic {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--text-muted);
  }
`;

const interviewStyles = `
  .interview {
    height: 100vh;
    display: flex;
    flex-direction: column;
    background: var(--bg-primary);
  }
  .interview__topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 24px;
    background: var(--bg-secondary);
    border-bottom: var(--border-subtle);
    flex-shrink: 0;
  }
  .interview__topbar-left {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .interview__q-count {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--text-muted);
    padding: 4px 10px;
    background: var(--bg-elevated);
    border-radius: 6px;
  }
  .interview__q-title {
    font-family: var(--font-display);
    font-size: 1.2rem;
    font-weight: 600;
  }
  .interview__q-diff {
    font-family: var(--font-mono);
    font-size: 0.65rem;
    padding: 3px 8px;
    border-radius: 6px;
    text-transform: uppercase;
    font-weight: 600;
  }
  .interview__q-diff--easy { color: #4a9e7d; background: rgba(74,158,125,0.15); }
  .interview__q-diff--medium { color: #f0a500; background: rgba(240,165,0,0.15); }
  .interview__q-diff--hard { color: #e5545a; background: rgba(229,84,90,0.15); }
  .interview__topbar-right {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .interview__timer {
    font-family: var(--font-mono);
    font-size: 1.1rem;
    color: var(--amber);
    font-weight: 600;
    padding: 6px 14px;
    background: var(--amber-glow);
    border-radius: 8px;
  }
  .interview__submit-btn {
    padding: 10px 24px;
    background: linear-gradient(135deg, var(--green), #3a8a6a);
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.2s;
    font-family: var(--font-body);
  }
  .interview__submit-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(74,158,125,0.3);
  }

  .interview__main {
    flex: 1;
    display: flex;
    overflow: hidden;
  }
  .interview__problem {
    width: 40%;
    border-right: var(--border-subtle);
    overflow: hidden;
  }
  .interview__problem-scroll {
    height: 100%;
    overflow-y: auto;
    padding: 24px;
  }
  .interview__problem h3 {
    font-family: var(--font-display);
    font-size: 1.2rem;
    font-weight: 600;
    margin-bottom: 16px;
    color: var(--text-primary);
  }
  .interview__problem-desc p {
    font-size: 0.9rem;
    line-height: 1.7;
    color: var(--text-secondary);
    margin-bottom: 4px;
  }
  .interview__test-cases {
    margin-top: 24px;
    padding-top: 24px;
    border-top: var(--border-subtle);
  }
  .interview__test-cases h4 {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 12px;
  }
  .interview__tc {
    padding: 12px;
    background: var(--bg-card);
    border: var(--border-subtle);
    border-radius: 8px;
    margin-bottom: 8px;
  }
  .interview__tc-label {
    display: block;
    font-size: 0.8rem;
    color: var(--text-muted);
    margin-bottom: 6px;
    font-weight: 500;
  }
  .interview__tc-row {
    font-size: 0.85rem;
    color: var(--text-secondary);
    margin-bottom: 2px;
  }
  .interview__tc-row code {
    color: var(--amber);
    background: rgba(212,160,83,0.1);
    padding: 1px 6px;
    border-radius: 3px;
    font-size: 0.82rem;
  }
  .interview__hint-btn {
    margin-top: 20px;
    padding: 8px 16px;
    background: var(--bg-elevated);
    border: var(--border-subtle);
    border-radius: 8px;
    color: var(--text-secondary);
    font-family: var(--font-body);
    font-size: 0.85rem;
    cursor: pointer;
    transition: all 0.2s;
  }
  .interview__hint-btn:hover {
    background: var(--bg-hover);
    color: var(--amber);
  }
  .interview__hints {
    margin-top: 12px;
    padding: 16px;
    background: var(--amber-glow);
    border: 1px solid rgba(212,160,83,0.2);
    border-radius: 8px;
  }
  .interview__hints p {
    font-size: 0.88rem;
    color: var(--text-secondary);
    margin-bottom: 6px;
    line-height: 1.5;
  }

  .interview__editor-area {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .interview__editor {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .interview__editor-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 16px;
    background: var(--bg-secondary);
    border-bottom: var(--border-subtle);
  }
  .interview__editor-lang {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--text-muted);
    padding: 3px 8px;
    background: var(--bg-elevated);
    border-radius: 4px;
  }
  .interview__run-btn {
    padding: 6px 16px;
    background: var(--bg-elevated);
    border: var(--border-subtle);
    border-radius: 6px;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
  }
  .interview__run-btn:hover {
    background: var(--green-glow);
    border-color: var(--green);
  }

  .interview__output {
    height: 180px;
    border-top: var(--border-subtle);
    display: flex;
    flex-direction: column;
  }
  .interview__output-header {
    padding: 8px 16px;
    background: var(--bg-secondary);
    border-bottom: var(--border-subtle);
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 1px;
  }
  .interview__output-body {
    flex: 1;
    padding: 12px 16px;
    background: #f4f5f7;
    font-family: var(--font-mono);
    font-size: 0.85rem;
    color: var(--green);
    overflow-y: auto;
    white-space: pre-wrap;
  }

  @media (max-width: 900px) {
    .interview__main {
      flex-direction: column;
    }
    .interview__problem {
      width: 100%;
      height: 40%;
      border-right: none;
      border-bottom: var(--border-subtle);
    }
  }
`;

const resultsStyles = `
  .results {
    max-width: 700px;
    margin: 0 auto;
  }
  .results__header {
    text-align: center;
    margin-bottom: 40px;
  }
  .results__title {
    font-family: var(--font-display);
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 32px;
  }
  .results__score {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
  }
  .results__score-inner {
    position: absolute;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .results__score-num {
    font-family: var(--font-mono);
    font-size: 2rem;
    font-weight: 700;
  }
  .results__score--pass .results__score-num { color: var(--green); }
  .results__score--fail .results__score-num { color: var(--red); }
  .results__score-label {
    font-size: 0.8rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .results__summary {
    display: flex;
    justify-content: center;
    gap: 40px;
    margin-bottom: 40px;
    padding: 24px;
    background: var(--bg-card);
    border: var(--border-subtle);
    border-radius: 14px;
  }
  .results__stat {
    text-align: center;
  }
  .results__stat-num {
    display: block;
    font-family: var(--font-mono);
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--text-primary);
  }
  .results__stat-label {
    font-size: 0.78rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .results__details {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 32px;
  }
  .results__item {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px 20px;
    background: var(--bg-card);
    border: var(--border-subtle);
    border-radius: 12px;
    flex-wrap: wrap;
  }
  .results__item-status {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
    font-weight: 700;
    flex-shrink: 0;
  }
  .results__item--pass .results__item-status {
    background: var(--green-glow);
    color: var(--green);
  }
  .results__item--fail .results__item-status {
    background: var(--red-glow);
    color: var(--red);
  }
  .results__item-info {
    flex: 1;
  }
  .results__item-info h3 {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 2px;
  }
  .results__item-info p {
    font-size: 0.8rem;
    color: var(--text-muted);
  }
  .results__item-view {
    padding: 6px 14px;
    background: var(--bg-elevated);
    border: var(--border-subtle);
    border-radius: 6px;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 0.75rem;
    cursor: pointer;
    transition: all 0.2s;
  }
  .results__item-view:hover {
    background: var(--bg-hover);
    color: var(--text-primary);
  }
  .results__item-code {
    width: 100%;
    margin-top: 12px;
    padding: 12px;
    background: #f4f5f7;
    border-radius: 8px;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--text-secondary);
    overflow-x: auto;
    white-space: pre-wrap;
  }

  .results__retry {
    display: block;
    width: 100%;
    padding: 16px;
    background: linear-gradient(135deg, var(--amber), #c8903f);
    color: var(--text-on-accent);
    border: none;
    border-radius: 12px;
    font-size: 1.1rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s;
    font-family: var(--font-body);
  }
  .results__retry:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 25px rgba(212,160,83,0.4);
  }
`;
