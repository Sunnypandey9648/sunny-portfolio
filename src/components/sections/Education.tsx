import { type FC } from 'react';
import { motion } from 'framer-motion';
import { education, experiences } from '@/data/portfolioData';
import './Education.css';

interface TimelineItem {
  id: string;
  type: 'work' | 'education';
  title: string;
  subtitle: string;
  period: string;
  location: string;
  color: string;
  icon: string;
  details?: string[];
}

const timelineItems: TimelineItem[] = [
  ...experiences.map((exp) => ({
    id: `work-${exp.id}`,
    type: 'work' as const,
    title: exp.role,
    subtitle: exp.company,
    period: exp.period,
    location: exp.location,
    color: exp.color,
    icon: exp.icon,
    details: exp.highlights.slice(0, 3),
  })),
  {
    id: 'edu-1',
    type: 'education',
    title: education.degree,
    subtitle: education.university,
    period: education.period,
    location: education.location,
    color: education.color,
    icon: '🎓',
    details: [`CGPA: ${education.cgpa}`, 'Computer Science & Engineering', 'Full-time'],
  },
];

const Education: FC = () => {
  return (
    <section className="section education" id="education">
      <div className="container">
        <motion.div
          className="education__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">// journey</p>
          <h2 className="section-title">
            Education & <span className="gradient-text">Timeline</span>
          </h2>
          <p className="section-subtitle">
            My professional journey from university to leading development teams.
          </p>
        </motion.div>

        <div className="education__timeline">
          {timelineItems.map((item, i) => (
            <motion.div
              key={item.id}
              className={`timeline-item timeline-item--${item.type}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <div className="timeline-item__connector">
                <div className="timeline-item__dot" style={{ background: item.color, boxShadow: `0 0 16px ${item.color}` }} />
                <div className="timeline-item__line" />
              </div>
              <div className="timeline-item__card" style={{ borderColor: `${item.color}33` }}>
                <div className="timeline-item__header">
                  <span className="timeline-item__icon">{item.icon}</span>
                  <div>
                    <h3 className="timeline-item__title">{item.title}</h3>
                    <p className="timeline-item__subtitle" style={{ color: item.color }}>{item.subtitle}</p>
                  </div>
                  <span className={`timeline-item__type timeline-item__type--${item.type}`}>
                    {item.type === 'work' ? 'Work' : 'Education'}
                  </span>
                </div>
                <div className="timeline-item__meta">
                  <span>📅 {item.period}</span>
                  <span>📍 {item.location}</span>
                </div>
                {item.details && (
                  <ul className="timeline-item__details">
                    {item.details.map((d, idx) => (
                      <li key={idx}>{d}</li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
