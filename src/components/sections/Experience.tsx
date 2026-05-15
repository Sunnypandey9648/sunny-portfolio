import { useState, type FC, type CSSProperties } from 'react';
import { experiences } from '@/data/portfolioData';
import { useInView } from '@/hooks/useInView';
import './Experience.css';

const Experience: FC = () => {
  const [active, setActive] = useState<number>(0);
  const [ref, inView] = useInView();

  const exp = experiences[active];

  return (
    <section className="section experience" id="experience">
      <div className="container">
        <div className={`exp__header ${inView ? 'animate-in' : ''}`} ref={ref as React.RefObject<HTMLDivElement>}>
          <p className="section-tag">// work_history</p>
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            A journey through 5+ years of building and shipping production software.
          </p>
        </div>

        <div className="exp__layout">
          <div className="exp__tabs">
            {experiences.map((e, i) => (
              <button
                key={e.id}
                className={`exp__tab ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
                style={active === i ? ({ '--accent': e.color } as CSSProperties) : {}}
              >
                <span className="exp__tab-icon">{e.icon}</span>
                <div className="exp__tab-info">
                  <div className="exp__tab-company">{e.company}</div>
                  <div className="exp__tab-period">{e.period}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="exp__panel" key={exp.id}>
            <div className="exp__panel-header">
              <div
                className="exp__panel-icon"
                style={{
                  background: `linear-gradient(135deg, ${exp.color}22, ${exp.color}44)`,
                  border: `1px solid ${exp.color}44`,
                }}
              >
                <span style={{ fontSize: '2rem' }}>{exp.icon}</span>
              </div>
              <div>
                <h3 className="exp__role">{exp.role}</h3>
                <div className="exp__company" style={{ color: exp.color }}>
                  {exp.company}
                </div>
                <div className="exp__meta">
                  <span>📅 {exp.period}</span>
                  <span>📍 {exp.location}</span>
                  <span className="exp__badge" style={{ borderColor: exp.color, color: exp.color }}>
                    {exp.type}
                  </span>
                </div>
              </div>
            </div>

            <div className="exp__highlights">
              {exp.highlights.map((h, i) => (
                <div
                  className="exp__highlight"
                  key={i}
                  style={{ '--delay': `${i * 0.1}s` } as CSSProperties}
                >
                  <span className="exp__highlight-arrow" style={{ color: exp.color }}>
                    ▸
                  </span>
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="exp__timeline">
          {experiences.map((e, i) => (
            <div className="exp__timeline-item" key={e.id}>
              <div
                className="exp__timeline-dot"
                style={{ background: e.color, boxShadow: `0 0 12px ${e.color}` }}
              />
              {i < experiences.length - 1 && <div className="exp__timeline-line" />}
              <div className="exp__timeline-label">
                <strong>{e.role}</strong>
                <span>{e.company}</span>
                <span className="exp__timeline-period">{e.period}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
