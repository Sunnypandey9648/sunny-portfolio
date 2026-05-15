import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Easter egg: Konami code
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;
document.addEventListener('keydown', (e) => {
  if (e.key === konamiCode[konamiIndex]) {
    konamiIndex++;
    if (konamiIndex === konamiCode.length) {
      konamiIndex = 0;
      document.body.style.transition = 'transform 1s';
      document.body.style.transform = 'rotate(360deg)';
      setTimeout(() => { document.body.style.transform = ''; }, 1000);
    }
  } else {
    konamiIndex = 0;
  }
});

// Console Easter egg
console.log(
  '%c👋 Hey there, curious developer!',
  'font-size: 18px; font-weight: bold; color: #00d4ff;'
);
console.log(
  '%cLooking for the source code? Check out: https://github.com/sunnypandey',
  'font-size: 12px; color: #94a3b8;'
);
console.log(
  '%c🚀 Built with React + TypeScript + Vite + Framer Motion',
  'font-size: 12px; color: #8b5cf6;'
);
