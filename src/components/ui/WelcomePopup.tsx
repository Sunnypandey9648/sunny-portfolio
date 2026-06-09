import { useState, useEffect, type FC, type CSSProperties } from 'react';
import './WelcomePopup.css';

const WelcomePopup: FC = () => {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const [typedText, setTypedText] = useState('');

  const subtitle = 'Where Ideas Meet Innovation 🚀';

  useEffect(() => {
    const hasVisited = sessionStorage.getItem('sp_welcomed');
    if (!hasVisited) {
      setVisible(true);
      sessionStorage.setItem('sp_welcomed', 'true');
    }
  }, []);

  useEffect(() => {
    if (!visible) return;
    let i = 0;
    const timer = setInterval(() => {
      if (i <= subtitle.length) {
        setTypedText(subtitle.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 60);
    return () => clearInterval(timer);
  }, [visible]);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => setVisible(false), 500);
  };

  if (!visible) return null;

  return (
    <div className={`welcome-overlay ${closing ? 'welcome-overlay--closing' : ''}`}>
      {/* Confetti particles */}
      <div className="welcome-confetti" aria-hidden="true">
        {Array.from({ length: 50 }).map((_, i) => (
          <span
            key={`c${i}`}
            className="welcome-confetti__piece"
            style={{
              '--conf-x': `${Math.random() * 100}%`,
              '--conf-delay': `${Math.random() * 2}s`,
              '--conf-duration': `${2 + Math.random() * 2}s`,
              '--conf-color': ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3', '#f368e0'][i % 8],
              '--conf-rotate': `${Math.random() * 360}deg`,
            } as CSSProperties}
          />
        ))}
      </div>

      {/* Floating petals */}
      <div className="welcome-petals" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={`p${i}`}
            className="welcome-petal"
            style={{
              '--petal-x': `${Math.random() * 100}%`,
              '--petal-delay': `${Math.random() * 3}s`,
              '--petal-duration': `${4 + Math.random() * 3}s`,
              '--petal-size': `${12 + Math.random() * 10}px`,
            } as CSSProperties}
          >
            🌸
          </span>
        ))}
      </div>

      {/* Floating stars */}
      <div className="welcome-stars" aria-hidden="true">
        {Array.from({ length: 15 }).map((_, i) => (
          <span
            key={`s${i}`}
            className="welcome-star"
            style={{
              '--star-x': `${10 + Math.random() * 80}%`,
              '--star-y': `${10 + Math.random() * 80}%`,
              '--star-delay': `${Math.random() * 4}s`,
              '--star-duration': `${2 + Math.random() * 3}s`,
            } as CSSProperties}
          >
            ✨
          </span>
        ))}
      </div>

      {/* Mini fireworks */}
      <div className="welcome-fireworks" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={`f${i}`}
            className="welcome-firework"
            style={{
              '--fw-x': `${15 + Math.random() * 70}%`,
              '--fw-y': `${15 + Math.random() * 50}%`,
              '--fw-delay': `${i * 0.5}s`,
              '--fw-color': ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#00d2d3'][i],
            } as CSSProperties}
          />
        ))}
      </div>

      {/* Popup card */}
      <div className={`welcome-card ${closing ? 'welcome-card--closing' : ''}`}>
        {/* Close button */}
        <button className="welcome-card__close" onClick={handleClose} aria-label="Close">
          ✕
        </button>

        {/* Rocket animation */}
        <div className="welcome-rocket" aria-hidden="true">🚀</div>

        {/* Sparkle ring */}
        <div className="welcome-sparkles" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={`sp${i}`}
              className="welcome-sparkle"
              style={{ '--sparkle-angle': `${i * 45}deg`, '--sparkle-delay': `${i * 0.2}s` } as CSSProperties}
            >
              ✨
            </span>
          ))}
        </div>

        <div className="welcome-card__emojis-top">🎉 ✨ 🌸 🎊</div>

        <h1 className="welcome-card__title">
          Welcome to <span className="welcome-card__name">Sunny's</span> Digital Portfolio
        </h1>

        <p className="welcome-card__subtitle">
          {typedText}
          <span className="welcome-card__cursor">|</span>
        </p>

        <p className="welcome-card__tagline">✨ Explore • Create • Inspire ✨</p>

        <div className="welcome-card__emojis-bottom">🎊 🌟 🎉 🌸</div>

        <button className="welcome-card__enter" onClick={handleClose}>
          <span>Enter Portfolio</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default WelcomePopup;
