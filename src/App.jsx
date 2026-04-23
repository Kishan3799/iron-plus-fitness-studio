import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollProgressBar from './components/ui/ScrollProgressBar';
import FloatingCTA from './components/FloatingCTA';
import Home from './pages/Home';
import Programs from './pages/Programs';
import Pricing from './pages/Pricing';
import Transformations from './pages/Transformations';
import Contact from './pages/Contact';
import { initLenis } from './lib/lenis';
import { ScrollTrigger } from './lib/gsap';

// Scroll to top on route change + refresh ScrollTrigger
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    // Delay to allow DOM update
    const timer = setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => clearTimeout(timer);
  }, [pathname]);
  return null;
}

export default function App() {
  // Initialize Lenis smooth scroll globally
  useEffect(() => {
    const lenis = initLenis();
    return () => lenis?.destroy?.();
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F0F0F0] overflow-x-hidden">
      <ScrollProgressBar />
      <ScrollToTop />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/transformations" element={<Transformations />} />
          <Route path="/contact" element={<Contact />} />
          {/* 404 Fallback */}
          <Route
            path="*"
            element={
              <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
                <p className="section-label mb-4">Error 404</p>
                <h1 className="font-display text-7xl text-neon-green neon-text mb-4">404</h1>
                <p className="text-muted font-body text-lg mb-8">
                  Page not found. Let&apos;s get you back on track.
                </p>
                <a href="/" className="btn-primary inline-flex">Back to Home</a>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
