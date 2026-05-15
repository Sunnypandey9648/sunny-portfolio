import { type FC } from 'react';
import { motion } from 'framer-motion';
import './NotFound.css';

const NotFound: FC = () => {
  return (
    <div className="not-found">
      <div className="not-found__bg" />
      <motion.div
        className="not-found__content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="not-found__code">
          <span className="not-found__4">4</span>
          <span className="not-found__0">0</span>
          <span className="not-found__4">4</span>
        </div>
        <h1 className="not-found__title">Page Not Found</h1>
        <p className="not-found__text">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <a href="/" className="btn btn-primary not-found__btn">
          ← Back to Portfolio
        </a>
      </motion.div>
      <div className="not-found__particles" aria-hidden="true">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="not-found__particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
          }} />
        ))}
      </div>
    </div>
  );
};

export default NotFound;
