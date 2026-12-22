import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { QuoteModal } from './components/layout/QuoteModal';
import { SearchCommandModal } from './components/layout/SearchCommandModal';
import { WhatsAppDock } from './components/layout/WhatsAppDock';
import { VideoTheatreModal } from './components/home/VideoTheatreModal';
import { ScrollGaugeBar, INDUSTRIAL_EASE } from './components/motion/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AboutPage } from './pages/AboutPage';
import { GalleryPage } from './pages/GalleryPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ContactPage } from './pages/ContactPage';

const ScrollToTopOnNavigate: React.FC = () => {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, search]);
  return null;
};

const AnimatedRoutes: React.FC<{
  onOpenQuote: (productName?: string) => void;
  onPlayVideo: (youtubeId: string, title: string) => void;
}> = ({ onOpenQuote, onPlayVideo }) => {
  const location = useLocation();

  return (
    <motion.main
      key={location.pathname}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: INDUSTRIAL_EASE }}
    >
      <Routes location={location}>
          <Route
            path="/"
            element={<HomePage onOpenQuote={onOpenQuote} onPlayVideo={onPlayVideo} />}
          />
          <Route
            path="/products"
            element={<ProductsPage onOpenQuote={onOpenQuote} onPlayVideo={onPlayVideo} />}
          />
          <Route
            path="/products/:productId"
            element={<ProductDetailPage onOpenQuote={onOpenQuote} onPlayVideo={onPlayVideo} />}
          />
          <Route path="/about" element={<AboutPage onOpenQuote={onOpenQuote} />} />
          <Route path="/gallery" element={<GalleryPage onPlayVideo={onPlayVideo} />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="*"
            element={<HomePage onOpenQuote={onOpenQuote} onPlayVideo={onPlayVideo} />}
          />
        </Routes>
    </motion.main>
  );
};

export function App() {
  const [quoteState, setQuoteState] = useState<{ open: boolean; product?: string }>({
    open: false,
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [videoState, setVideoState] = useState<{ youtubeId: string | null; title?: string }>({
    youtubeId: null,
  });
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const anyModalOpen = quoteState.open || searchOpen || Boolean(videoState.youtubeId);

  useEffect(() => {
    if (anyModalOpen) {
      lenisRef.current?.stop();
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      lenisRef.current?.start();
    };
  }, [anyModalOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleOpenQuote = (productName?: string) => {
    setQuoteState({ open: true, product: productName });
  };

  const handlePlayVideo = (youtubeId: string, title: string) => {
    setVideoState({ youtubeId, title });
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTopOnNavigate />
        <ScrollGaugeBar />
        <Navbar
          onOpenSearch={() => setSearchOpen(true)}
          onOpenQuote={handleOpenQuote}
        />

        <AnimatedRoutes onOpenQuote={handleOpenQuote} onPlayVideo={handlePlayVideo} />

        <Footer onOpenQuote={handleOpenQuote} />

        <WhatsAppDock onOpenQuote={handleOpenQuote} />

        <QuoteModal
          isOpen={quoteState.open}
          initialProduct={quoteState.product}
          onClose={() => setQuoteState({ open: false })}
        />
        <SearchCommandModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
        <VideoTheatreModal
          youtubeId={videoState.youtubeId}
          title={videoState.title}
          onClose={() => setVideoState({ youtubeId: null })}
        />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
