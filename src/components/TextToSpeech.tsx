import { useState, useEffect, useCallback, useRef } from 'react';

export default function TextToSpeech() {
  const [showButton, setShowButton] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [selectedText, setSelectedText] = useState('');
  const buttonRef = useRef<HTMLDivElement>(null);
  const hideTimeout = useRef<ReturnType<typeof setTimeout>>();

  const handleSelection = useCallback(() => {
    const selection = window.getSelection();
    const text = selection?.toString().trim() || '';

    if (text.length > 2) {
      const range = selection?.getRangeAt(0);
      if (range) {
        const rect = range.getBoundingClientRect();
        setPosition({
          x: rect.left + rect.width / 2,
          y: rect.top - 10,
        });
        setSelectedText(text);
        setShowButton(true);
        if (hideTimeout.current) clearTimeout(hideTimeout.current);
      }
    } else {
      // Delay hiding to allow button click
      hideTimeout.current = setTimeout(() => {
        if (!isSpeaking) {
          setShowButton(false);
        }
      }, 200);
    }
  }, [isSpeaking]);

  useEffect(() => {
    document.addEventListener('mouseup', handleSelection);
    document.addEventListener('touchend', handleSelection);
    return () => {
      document.removeEventListener('mouseup', handleSelection);
      document.removeEventListener('touchend', handleSelection);
      if (hideTimeout.current) clearTimeout(hideTimeout.current);
    };
  }, [handleSelection]);

  const speak = useCallback(() => {
    if (!selectedText) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setShowButton(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(selectedText);
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.volume = 1;

    // Try to use a good English voice
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(v =>
      v.name.includes('Samantha') ||
      v.name.includes('Google') ||
      v.name.includes('Microsoft') ||
      (v.lang.startsWith('en') && v.localService)
    );
    if (preferred) utterance.voice = preferred;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => {
      setIsSpeaking(false);
      setShowButton(false);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setShowButton(false);
    };

    window.speechSynthesis.speak(utterance);
  }, [selectedText, isSpeaking]);

  // Preload voices
  useEffect(() => {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }, []);

  if (!showButton) return null;

  return (
    <div
      ref={buttonRef}
      className={`tts-float ${isSpeaking ? 'tts-float--speaking' : ''}`}
      style={{
        position: 'fixed',
        left: `${Math.min(Math.max(position.x, 30), window.innerWidth - 30)}px`,
        top: `${Math.max(position.y - 48, 10)}px`,
        transform: 'translateX(-50%)',
        zIndex: 10000,
      }}
      onMouseDown={(e) => e.preventDefault()}
    >
      <button className="tts-btn" onClick={speak} title={isSpeaking ? 'Stop reading' : 'Listen to selection'}>
        {isSpeaking ? (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="3" y="3" width="4" height="10" rx="1" fill="currentColor" />
            <rect x="9" y="3" width="4" height="10" rx="1" fill="currentColor" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 1.5v13L3.5 10.5H1V5.5h2.5L8 1.5z" fill="currentColor"/>
            <path d="M11 4.5c.8.8 1.3 2 1.3 3.5s-.5 2.7-1.3 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M13 2.5c1.3 1.3 2 3.2 2 5.5s-.7 4.2-2 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        )}
        <span>{isSpeaking ? 'Stop' : 'Listen'}</span>
      </button>
      {isSpeaking && <div className="tts-pulse" />}

      <style>{`
        .tts-float {
          animation: ttsPopIn 0.2s ease-out;
        }
        @keyframes ttsPopIn {
          from { opacity: 0; transform: translateX(-50%) translateY(6px) scale(0.9); }
          to { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
        }
        .tts-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          background: var(--amber, #d4a053);
          color: #080810;
          border: none;
          border-radius: 20px;
          font-family: var(--font-mono, monospace);
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 4px 16px rgba(212, 160, 83, 0.35);
          white-space: nowrap;
        }
        .tts-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 4px 20px rgba(212, 160, 83, 0.5);
        }
        .tts-float--speaking .tts-btn {
          background: #e5545a;
          box-shadow: 0 4px 16px rgba(229, 84, 90, 0.35);
        }
        .tts-float--speaking .tts-btn:hover {
          box-shadow: 0 4px 20px rgba(229, 84, 90, 0.5);
        }
        .tts-pulse {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 100%;
          height: 100%;
          border-radius: 20px;
          border: 2px solid rgba(229, 84, 90, 0.4);
          animation: ttsPulse 1.5s ease-out infinite;
          pointer-events: none;
        }
        @keyframes ttsPulse {
          0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(1.5); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
