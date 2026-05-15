import { useEffect, useRef, useState, useCallback, type FC } from 'react';
import { personalInfo, stats } from '@/data/portfolioData';
import { scrollToSection } from '@/utils/helpers';
import type { Stat } from '@/types';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Hero.css';

const ROLES: string[] = personalInfo.taglines;

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  o: number;
}

const Hero: FC = () => {
  const [roleIdx, setRoleIdx] = useState<number>(0);
  const [displayed, setDisplayed] = useState<string>('');
  const [typing, setTyping] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const role = ROLES[roleIdx];
    let i = 0;
    let timer: ReturnType<typeof setInterval>;

    if (typing) {
      timer = setInterval(() => {
        setDisplayed(role.slice(0, i + 1));
        i++;
        if (i >= role.length) {
          clearInterval(timer);
          setTimeout(() => setTyping(false), 2000);
        }
      }, 60);
    } else {
      let j = role.length;
      timer = setInterval(() => {
        setDisplayed(role.slice(0, j - 1));
        j--;
        if (j <= 0) {
          clearInterval(timer);
          setRoleIdx((idx) => (idx + 1) % ROLES.length);
          setTyping(true);
        }
      }, 30);
    }
    return () => clearInterval(timer);
  }, [roleIdx, typing]);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = (canvas.width = canvas.offsetWidth);
    let H = (canvas.height = canvas.offsetHeight);
    let animId: number;

    const particles: Particle[] = Array.from({ length: 50 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      o: Math.random() * 0.5 + 0.1,
    }));

    const draw = (): void => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,255,${p.o})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const d = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
          if (d < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0,212,255,${0.06 * (1 - d / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    const onResize = (): void => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    const cleanup = initCanvas();
    return cleanup;
  }, [initCanvas]);

  const headlineParts = personalInfo.headline.split(' | ');

  return (
    <section className="hero" id="hero">
      <canvas ref={canvasRef} className="hero__canvas" />
      <div className="hero__orbs" aria-hidden="true">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__orb hero__orb--3" />
      </div>

      <div className="container hero__grid">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            <span>Available for opportunities</span>
          </div>

          <h1 className="hero__name">{personalInfo.name}</h1>

          <div className="hero__title-line">
            <span className="hero__title-role">{personalInfo.title}</span>
          </div>

          <div className="hero__headline">
            {headlineParts.map((part, i) => (
              <span key={i} className="hero__headline-chip">
                {part}
              </span>
            ))}
          </div>

          <div className="hero__location">
            <span className="hero__location-icon">📍</span>
            <span>Noida, Uttar Pradesh, India</span>
          </div>

          <h2 className="hero__role">
            <span className="hero__role-text">{displayed}</span>
            <span className="hero__cursor">|</span>
          </h2>

          <p className="hero__bio">{personalInfo.bio}</p>

          <div className="hero__actions">
            <button className="btn btn-primary hero__btn" onClick={() => scrollToSection('projects')}>
              View Projects
              <span className="btn__arrow">→</span>
            </button>
            <button className="btn btn-outline hero__btn" onClick={() => scrollToSection('contact')}>
              Let&apos;s Talk
            </button>
            <a
              className="btn btn-outline hero__btn hero__btn--resume"
              href={personalInfo.resumeUrl}
              download
            >
              📄 Resume
            </a>
          </div>

          <div className="hero__socials">
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hero__social" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hero__social" aria-label="GitHub">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
            </a>
            <a href={`mailto:${personalInfo.email}`} className="hero__social" aria-label="Email">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero__photo-wrap"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="hero__photo-ring" />
          <div className="hero__photo-ring hero__photo-ring--2" />
          <div className="hero__photo-glow" />
          <div className="hero__photo">
            <img src="/sunny-pandey.png" alt="Sunny Pandey" />
          </div>
          <div className="hero__photo-badge">
            <span className="hero__photo-badge-dot" />
            <span>5+ Yrs Exp</span>
          </div>
        </motion.div>
      </div>

      <div className="container">
        <div className="hero__stats">
          {stats.map((s: Stat, i: number) => (
            <StatCounter key={s.label} stat={s} index={i} />
          ))}
        </div>
      </div>

      <div className="hero__scroll-hint" aria-hidden="true">
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
};

const StatCounter: FC<{ stat: Stat; index: number }> = ({ stat, index }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <motion.div
      className="hero__stat"
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
      <div className="hero__stat-value" style={{ color: stat.color }}>
        {inView ? (
          <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} />
        ) : (
          <>0{stat.suffix}</>
        )}
      </div>
      <div className="hero__stat-label">{stat.label}</div>
    </motion.div>
  );
};

export default Hero;
