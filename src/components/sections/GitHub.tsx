import { useState, useEffect, type FC } from 'react';
import { motion } from 'framer-motion';
import './GitHub.css';

interface ContributionDay {
  level: number;
}

const GitHub: FC = () => {
  const [contributions, setContributions] = useState<ContributionDay[]>([]);

  useEffect(() => {
    const generateMockContributions = () => {
      const days: ContributionDay[] = [];
      for (let i = 0; i < 365; i++) {
        const rand = Math.random();
        let level = 0;
        if (rand > 0.4) level = 1;
        if (rand > 0.6) level = 2;
        if (rand > 0.75) level = 3;
        if (rand > 0.88) level = 4;
        days.push({ level });
      }
      return days;
    };
    setContributions(generateMockContributions());
  }, []);

  const totalContributions = contributions.filter((c) => c.level > 0).length;
  const currentStreak = 42;
  const longestStreak = 78;

  return (
    <section className="section github" id="github">
      <div className="container">
        <motion.div
          className="github__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">// open_source</p>
          <h2 className="section-title">
            GitHub <span className="gradient-text">Activity</span>
          </h2>
          <p className="section-subtitle">
            Consistent coding habits and open source contributions.
          </p>
        </motion.div>

        <motion.div
          className="github__content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="github__stats">
            <div className="github__stat-card">
              <div className="github__stat-value">{totalContributions}+</div>
              <div className="github__stat-label">Contributions</div>
            </div>
            <div className="github__stat-card">
              <div className="github__stat-value">{currentStreak}</div>
              <div className="github__stat-label">Day Streak</div>
            </div>
            <div className="github__stat-card">
              <div className="github__stat-value">{longestStreak}</div>
              <div className="github__stat-label">Longest Streak</div>
            </div>
            <div className="github__stat-card">
              <div className="github__stat-value">15+</div>
              <div className="github__stat-label">Repositories</div>
            </div>
          </div>

          <div className="github__graph">
            <div className="github__graph-label">Contribution Graph</div>
            <div className="github__grid">
              {contributions.map((day, i) => (
                <div
                  key={i}
                  className={`github__cell github__cell--${day.level}`}
                  title={`${day.level} contributions`}
                />
              ))}
            </div>
            <div className="github__legend">
              <span>Less</span>
              <div className="github__cell github__cell--0" />
              <div className="github__cell github__cell--1" />
              <div className="github__cell github__cell--2" />
              <div className="github__cell github__cell--3" />
              <div className="github__cell github__cell--4" />
              <span>More</span>
            </div>
          </div>

          <a
            href="https://github.com/sunnypandey"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline github__link"
          >
            View GitHub Profile →
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default GitHub;
