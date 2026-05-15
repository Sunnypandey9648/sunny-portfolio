import { type FC } from 'react';
import { techMarquee } from '@/data/portfolioData';
import './Marquee.css';

const Marquee: FC = () => {
  const doubled = [...techMarquee, ...techMarquee];

  return (
    <div className="marquee-section">
      <div className="marquee-track">
        {doubled.map((tech, i) => (
          <span key={`${tech}-${i}`} className="marquee-item">
            <span className="marquee-dot">◈</span>
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
