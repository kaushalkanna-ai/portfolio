import React, { lazy, Suspense, useEffect, useRef } from 'react';
import { LazyMotion, domAnimation, AnimatePresence, motion } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { detectPerformance } from './utils/performanceDetection';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ConsoleWelcome from './components/ConsoleWelcome';
import SEO from './components/SEO';
import Footer from './components/Footer';
import Analytics from './components/Analytics';

const About = lazy(() => import('./components/About'));
const Education = lazy(() => import('./components/Education'));
const Experience = lazy(() => import('./components/Experience'));
const Impact = lazy(() => import('./components/Impact'));
const Contact = lazy(() => import('./components/Contact'));
const LoadingScreen = lazy(() => import('./components/LoadingScreen'));

const CaseStudy = lazy(() => import('./pages/CaseStudy'));
const Now = lazy(() => import('./pages/Now'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const NotFound = lazy(() => import('./pages/NotFound'));

import Lenis from 'lenis';

const ScrollProgress = () => {
  const progressRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let lenis = null;
    let rafId = null;

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
      });

      const raf = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };

      rafId = requestAnimationFrame(raf);
    }

    let requestRunning = false;

    const handleScroll = () => {
      if (!requestRunning && progressRef.current) {
        requestRunning = true;
        requestAnimationFrame(() => {
          if (progressRef.current) {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = totalHeight > 0 ? window.scrollY / totalHeight : 0;
            progressRef.current.style.transform = `scaleX(${progress})`;
          }
          requestRunning = false;
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      ref={progressRef}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[var(--accent)] origin-left z-[60] will-change-transform"
      style={{ transform: 'scaleX(0)' }}
    />
  );
};

const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      let attempts = 0;

      const scrollToElement = () => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          return true;
        }
        return false;
      };

      if (!scrollToElement()) {
        const interval = setInterval(() => {
          attempts++;
          if (scrollToElement() || attempts > 20) {
            clearInterval(interval);
          }
        }, 100);

        return () => clearInterval(interval);
      }
    }
  }, [hash]);

  return (
    <>
      <SEO />
      <Hero />
      <Suspense fallback={<LoadingScreen />}>
        <About />
        <Experience />
        <Impact />
        <Education />
        <Contact />
      </Suspense>
    </>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();
  const performance = detectPerformance();
  const shouldAnimate = !performance.prefersReducedMotion && !performance.animationsDisabled;

  const pageVariants = {
    initial: shouldAnimate ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 },
    animate: { opacity: 1, y: 0 },
    exit: shouldAnimate ? { opacity: 0, y: -6 } : { opacity: 1, y: 0 }
  };

  const pageTransition = {
    type: 'tween',
    ease: [0.22, 1, 0.36, 1],
    duration: 0.28
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <motion.div
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
          >
            <Home />
          </motion.div>
        } />
        <Route path="/projects/:slug" element={
          <Suspense fallback={<LoadingScreen message="Loading case study" />}>
            <motion.div
              initial="initial"
              animate="animate"
              exit="exit"
              variants={pageVariants}
              transition={pageTransition}
            >
              <CaseStudy />
            </motion.div>
          </Suspense>
        } />
        <Route path="/now" element={
          <Suspense fallback={<LoadingScreen message="Loading" />}>
            <motion.div
              initial="initial"
              animate="animate"
              exit="exit"
              variants={pageVariants}
              transition={pageTransition}
            >
              <Now />
            </motion.div>
          </Suspense>
        } />
        <Route path="/writing/:slug" element={
          <Suspense fallback={<LoadingScreen message="Loading essay" />}>
            <motion.div
              initial="initial"
              animate="animate"
              exit="exit"
              variants={pageVariants}
              transition={pageTransition}
            >
              <BlogPost />
            </motion.div>
          </Suspense>
        } />
        <Route path="*" element={
          <Suspense fallback={<LoadingScreen message="Loading" />}>
            <motion.div
              initial="initial"
              animate="animate"
              exit="exit"
              variants={pageVariants}
              transition={pageTransition}
            >
              <NotFound />
            </motion.div>
          </Suspense>
        } />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <HelmetProvider>
      <LazyMotion features={domAnimation}>
        <Router>
          <Analytics />
          <ConsoleWelcome />
          <div className="bg-[var(--bg)] min-h-screen text-[var(--text-primary)]">
            <ScrollProgress />
            <Navbar />
            <main>
              <AnimatedRoutes />
            </main>
            <Footer />
          </div>
        </Router>
      </LazyMotion>
    </HelmetProvider>
  );
}

export default App;
