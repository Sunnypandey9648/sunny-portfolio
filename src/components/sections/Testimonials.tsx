import { useState, useEffect, useCallback, type FC } from 'react';
import { testimonials } from '@/data/portfolioData';
import { useInView } from '@/hooks/useInView';
import './Testimonials.css';

const AUTO_PLAY_INTERVAL = 6000;

const Testimonials: FC = () => {
  const [active, setActive] = useState<number>(0);
  const [ref, inView] = useInView();
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, AUTO_PLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <div className={`testimonials__header ${inView ? 'animate-in' : ''}`} ref={ref as React.RefObject<HTMLDivElement>}>
          <p className="section-tag">// what_they_say</p>
          <h2 className="section-title">
            Client <span className="gradient-text">Reviews</span>
          </h2>
          <p className="section-subtitle">
            Words from the people I&apos;ve had the privilege of working with.
          </p>
        </div>

        <div
          className="testimonials__layout"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="testimonials__featured" key={active}>
            <div className="testimonials__quote-icon">&ldquo;</div>
            <blockquote className="testimonials__quote">{testimonials[active].text}</blockquote>
            <div className="testimonials__author">
              <div
                className="testimonials__avatar"
                style={{ background: testimonials[active].color }}
              >
                {testimonials[active].avatar}
              </div>
              <div>
                <div className="testimonials__name">{testimonials[active].name}</div>
                <div className="testimonials__role">
                  {testimonials[active].role}, {testimonials[active].company}
                </div>
              </div>
              <div className="testimonials__stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
            </div>
          </div>

          <div className="testimonials__cards">
            {testimonials.map((t, i) => (
              <div
                key={t.id}
                className={`testimonials__card ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setActive(i)}
              >
                <div className="testimonials__card-avatar" style={{ background: t.color }}>
                  {t.avatar}
                </div>
                <div>
                  <div className="testimonials__card-name">{t.name}</div>
                  <div className="testimonials__card-role">{t.role}</div>
                  <div className="testimonials__card-company">{t.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonials__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonials__dot ${active === i ? 'active' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`View testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
