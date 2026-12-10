import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import FloatingHearts from './components/FloatingHearts';
import CustomCursor from './components/CustomCursor';
import IntroScreen from './components/IntroScreen';
import HeroSection from './components/HeroSection';
import LoveLetter from './components/LoveLetter';
import MemoryGallery from './components/MemoryGallery';
import FinalSurprise from './components/FinalSurprise';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [celebrating, setCelebrating] = useState(false);

  const floatingIntensity = !isOpened
    ? 'intro'
    : celebrating
    ? 'celebration'
    : 'ambient';

  return (
    <div className="app-shell">
      {/* Custom desktop cursor + glowing heart trail + ambient spotlight */}
      <CustomCursor />

      {/* Continuous floating hearts and soft stardust particles */}
      <FloatingHearts intensity={floatingIntensity} />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <IntroScreen key="intro" onReveal={() => setIsOpened(true)} />
        ) : (
          <motion.main
            key="main-experience"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative', zIndex: 2 }}
          >
            {/* Minimalist floating navigation pill */}
            <motion.nav
              aria-label="Anniversary sections"
              className="floating-nav"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
            >
              <span className="nav-brand-dot">
                <Heart size={12} fill="#A4133C" color="#FFB3C6" />
                38 Months
              </span>
              <a href="#our-story">Us</a>
              <a href="#love-letter">Letter</a>
              <a href="#memories">Memories</a>
              <a href="#forever">Forever</a>
            </motion.nav>

            {/* 1. Main Hero Section — Centerpiece Photograph */}
            <HeroSection />

            {/* Subtle Divider */}
            <div className="romantic-divider" aria-hidden="true">
              <span className="romantic-divider-line" />
              <Heart size={14} fill="#A4133C" color="#FFB3C6" />
              <span className="romantic-divider-line" />
            </div>

            {/* 2. Love Letter Section */}
            <LoveLetter />

            {/* Subtle Divider */}
            <div className="romantic-divider" aria-hidden="true">
              <span className="romantic-divider-line" />
              <Heart size={14} fill="#A4133C" color="#FFB3C6" />
              <span className="romantic-divider-line" />
            </div>

            {/* 3. Our Memories Gallery */}
            <MemoryGallery />

            {/* 4. Final Surprise Section */}
            <FinalSurprise onCelebrate={() => setCelebrating(true)} />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
