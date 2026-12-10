import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Feather, Camera, Sparkles } from 'lucide-react';
import FloatingHearts from './components/FloatingHearts';
import CustomCursor from './components/CustomCursor';
import IntroScreen from './components/IntroScreen';
import HeroSection from './components/HeroSection';
import LoveLetter from './components/LoveLetter';
import MemoryGallery from './components/MemoryGallery';
import FinalSurprise from './components/FinalSurprise';

const NAV_ITEMS = [
  { id: 'our-story', label: 'Us', Icon: Heart },
  { id: 'love-letter', label: 'Letter', Icon: Feather },
  { id: 'memories', label: 'Memories', Icon: Camera },
  { id: 'forever', label: 'Forever', Icon: Sparkles },
];

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [activeSection, setActiveSection] = useState('our-story');

  useEffect(() => {
    if (!isOpened) return;

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isOpened]);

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
            {/* Responsive floating navigation bar */}
            <div className="floating-nav-wrap">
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
                <div className="floating-nav-links">
                  {NAV_ITEMS.map(({ id, label, Icon }) => {
                    const isActive = activeSection === id;
                    return (
                      <a
                        key={id}
                        href={`#${id}`}
                        className={isActive ? 'nav-link is-active' : 'nav-link'}
                        onClick={() => setActiveSection(id)}
                      >
                        <Icon size={13} className="nav-link-icon" />
                        <span>{label}</span>
                      </a>
                    );
                  })}
                </div>
              </motion.nav>
            </div>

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
