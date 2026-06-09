import { useState, useEffect, lazy, Suspense, type FC } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Marquee from '@/components/sections/Marquee';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Experience from '@/components/sections/Experience';
import Projects from '@/components/sections/Projects';
import Testimonials from '@/components/sections/Testimonials';
import Certifications from '@/components/sections/Certifications';
import Publications from '@/components/sections/Publications';
import Awards from '@/components/sections/Awards';
import Contact from '@/components/sections/Contact';
import Services from '@/components/sections/Services';
import GenAI from '@/components/sections/GenAI';
import Education from '@/components/sections/Education';
import GitHub from '@/components/sections/GitHub';
import ScrollProgress from '@/components/ui/ScrollProgress';
import BackToTop from '@/components/ui/BackToTop';
import Chatbot from '@/components/ui/Chatbot';
import CustomCursor from '@/components/ui/CustomCursor';
import CommandPalette from '@/components/ui/CommandPalette';
import WelcomePopup from '@/components/ui/WelcomePopup';
import { useScrollspy } from '@/hooks/useScrollspy';

const NotFound = lazy(() => import('@/components/pages/NotFound'));

const SECTIONS: string[] = [
  'hero',
  'about',
  'skills',
  'experience',
  'projects',
  'services',
  'genai',
  'testimonials',
  'certifications',
  'publications',
  'education',
  'awards',
  'github',
  'contact',
];

const Portfolio: FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const activeSection = useScrollspy(SECTIONS);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loader">
        <div className="loader__logo">{'<SP />'}</div>
        <div className="loader__bar-track">
          <div className="loader__bar-fill" />
        </div>
      </div>
    );
  }

  return (
    <>
      <WelcomePopup />
      <CustomCursor />
      <CommandPalette />
      <ScrollProgress />
      <div className="grid-bg" aria-hidden="true" />
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <GenAI />
        <Testimonials />
        <Certifications />
        <Publications />
        <Education />
        <Awards />
        <GitHub />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <Chatbot />
    </>
  );
};

const App: FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route
          path="*"
          element={
            <Suspense fallback={<div className="loader"><div className="loader__logo">{'<SP />'}</div></div>}>
              <NotFound />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
