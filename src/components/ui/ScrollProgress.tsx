import { useEffect, useState, type FC } from 'react';
import './ScrollProgress.css';

const ScrollProgress: FC = () => {
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const onScroll = (): void => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return <div className="scroll-progress" style={{ width: `${progress}%` }} />;
};

export default ScrollProgress;
