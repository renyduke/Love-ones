import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Camera,
  Sparkles,
  Moon,
  Compass,
  Heart,
  Infinity as InfinityIcon,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Play,
  Pause,
  Images,
} from 'lucide-react';
import { MEMORY_ITEMS } from '../data/anniversaryData';

const ICON_MAP = {
  sparkles: Sparkles,
  moon: Moon,
  compass: Compass,
  heart: Heart,
  camera: Camera,
  infinity: InfinityIcon,
};

// Smooth directional slide + gentle zoom & fade variants
const SLIDE_VARIANTS = {
  enter: (direction) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0.35,
    scale: 1.06,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: 'spring', stiffness: 260, damping: 30, mass: 0.9 },
      opacity: { duration: 0.45, ease: 'easeOut' },
      scale: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  },
  exit: (direction) => ({
    x: direction > 0 ? '-60%' : '60%',
    opacity: 0,
    scale: 0.96,
    transition: {
      x: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      opacity: { duration: 0.35, ease: 'easeIn' },
      scale: { duration: 0.4, ease: 'easeIn' },
    },
  }),
};

function MemoryPlaceholderVisual({ item, large = false }) {
  const Icon = ICON_MAP[item.icon] || Heart;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: `linear-gradient(145deg, ${item.palette[0]} 0%, ${item.palette[1]} 52%, ${item.palette[2]} 100%)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: large ? '40px' : '24px',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: large ? '320px' : '180px',
          height: large ? '320px' : '180px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255, 179, 198, 0.24) 0%, transparent 70%)',
          filter: 'blur(16px)',
        }}
      />

      <div
        style={{
          position: 'relative',
          width: large ? '88px' : '64px',
          height: large ? '88px' : '64px',
          borderRadius: '50%',
          border: '1px solid rgba(255, 229, 236, 0.32)',
          background: 'rgba(20, 10, 14, 0.28)',
          backdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '14px',
          boxShadow: '0 8px 28px rgba(0, 0, 0, 0.28)',
        }}
      >
        <Icon size={large ? 32 : 24} color={item.accent} strokeWidth={1.6} />
      </div>

      <span
        style={{
          position: 'relative',
          fontFamily: 'var(--font-display)',
          fontStyle: 'italic',
          fontSize: large ? '1.35rem' : '1.05rem',
          color: '#FFE5EC',
          letterSpacing: '0.03em',
          textAlign: 'center',
        }}
      >
        {item.date}
      </span>

      <span
        style={{
          position: 'relative',
          marginTop: '6px',
          fontSize: '0.68rem',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'rgba(255, 229, 236, 0.62)',
        }}
      >
        Keepsake Frame
      </span>
    </div>
  );
}

/**
 * Animated auto-sliding photo carousel rendered inside a memory card
 * whenever that chapter has multiple photos in `item.slides`.
 */
function CardSlideshow({ slides, onExpandAt }) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.25 });
  const [[slideIdx, direction], setSlideState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);

  const paginate = useCallback(
    (delta) => {
      setSlideState(([curr]) => [
        (curr + delta + slides.length) % slides.length,
        delta,
      ]);
    },
    [slides.length]
  );

  const goToSlide = (targetIdx, e) => {
    e.stopPropagation();
    setSlideState(([curr]) => [targetIdx, targetIdx >= curr ? 1 : -1]);
  };

  useEffect(() => {
    if (paused || !isInView) return;
    const timer = setInterval(() => {
      paginate(1);
    }, 3800);
    return () => clearInterval(timer);
  }, [paused, isInView, paginate]);

  const activeSlide = slides[slideIdx];

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onClick={() => onExpandAt(slideIdx)}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background:
          'radial-gradient(ellipse at center, rgba(89, 13, 34, 0.45) 0%, #140A0E 80%)',
      }}
    >
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.img
          key={activeSlide.src}
          src={activeSlide.src}
          alt={activeSlide.alt}
          custom={direction}
          variants={SLIDE_VARIANTS}
          initial="enter"
          animate="center"
          exit="exit"
          loading="lazy"
          decoding="async"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </AnimatePresence>

      {/* Soft bottom gradient for legible dots */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(20,10,14,0.28) 0%, transparent 32%, transparent 66%, rgba(20,10,14,0.68) 100%)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* Slide counter pill */}
      <span
        style={{
          position: 'absolute',
          top: '14px',
          left: '14px',
          zIndex: 3,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '5px',
          padding: '5px 10px',
          borderRadius: '999px',
          background: 'rgba(20, 10, 14, 0.78)',
          border: '1px solid rgba(255, 179, 198, 0.3)',
          fontSize: '0.7rem',
          fontWeight: 500,
          letterSpacing: '0.06em',
          color: '#FFE5EC',
        }}
      >
        <Images size={12} color="#FFB3C6" />
        <span>
          {slideIdx + 1} / {slides.length}
        </span>
      </span>

      {/* Inline Prev / Next buttons */}
      <button
        type="button"
        aria-label="Previous photo"
        onClick={(e) => {
          e.stopPropagation();
          paginate(-1);
        }}
        style={{
          position: 'absolute',
          left: '10px',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 3,
          width: '30px',
          height: '30px',
          borderRadius: '50%',
          border: '1px solid rgba(255, 229, 236, 0.28)',
          background: 'rgba(20, 10, 14, 0.72)',
          color: '#FFE5EC',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ChevronLeft size={16} />
      </button>

      <button
        type="button"
        aria-label="Next photo"
        onClick={(e) => {
          e.stopPropagation();
          paginate(1);
        }}
        style={{
          position: 'absolute',
          right: '10px',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 3,
          width: '30px',
          height: '30px',
          borderRadius: '50%',
          border: '1px solid rgba(255, 229, 236, 0.28)',
          background: 'rgba(20, 10, 14, 0.72)',
          color: '#FFE5EC',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ChevronRight size={16} />
      </button>

      {/* Interactive slide dots */}
      <div
        style={{
          position: 'absolute',
          bottom: '12px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 3,
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        {slides.map((_, idx) => {
          const active = idx === slideIdx;
          return (
            <button
              key={idx}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              onClick={(e) => goToSlide(idx, e)}
              style={{
                width: active ? '20px' : '7px',
                height: '7px',
                borderRadius: '999px',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                background: active
                  ? '#FFB3C6'
                  : 'rgba(255, 229, 236, 0.45)',
                boxShadow: active
                  ? '0 0 10px rgba(255, 179, 198, 0.8)'
                  : 'none',
                transition: 'width 0.3s ease, background 0.3s ease',
              }}
            />
          );
        })}
      </div>

      {/* Smooth animated progress bar (only runs while card is visible) */}
      {!paused && isInView && (
        <motion.div
          key={`progress-${slideIdx}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 3.8, ease: 'linear' }}
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '2.5px',
            transformOrigin: 'left center',
            background: 'linear-gradient(90deg, #A4133C, #FFB3C6)',
            zIndex: 4,
          }}
        />
      )}
    </div>
  );
}

export default function MemoryGallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [[lightboxSlide, slideDir], setLightboxSlideState] = useState([0, 1]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const selectedItem =
    selectedIndex !== null ? MEMORY_ITEMS[selectedIndex] : null;
  const activeSlides = selectedItem?.slides || null;

  const openChapter = (chapterIndex, initialSlide = 0) => {
    setSelectedIndex(chapterIndex);
    setLightboxSlideState([initialSlide, 1]);
    setIsAutoPlaying(true);
  };

  const handleNextSlideOrChapter = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      if (activeSlides && activeSlides.length > 1) {
        setLightboxSlideState(([curr]) => [
          (curr + 1) % activeSlides.length,
          1,
        ]);
      } else {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % MEMORY_ITEMS.length
        );
        setLightboxSlideState([0, 1]);
      }
    },
    [activeSlides]
  );

  const handlePrevSlideOrChapter = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      if (activeSlides && activeSlides.length > 1) {
        setLightboxSlideState(([curr]) => [
          (curr - 1 + activeSlides.length) % activeSlides.length,
          -1,
        ]);
      } else {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + MEMORY_ITEMS.length) % MEMORY_ITEMS.length
        );
        setLightboxSlideState([0, -1]);
      }
    },
    [activeSlides]
  );

  const switchChapter = (delta, e) => {
    if (e) e.stopPropagation();
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev + delta + MEMORY_ITEMS.length) % MEMORY_ITEMS.length
    );
    setLightboxSlideState([0, delta]);
  };

  // Auto-play inside Lightbox when viewing a multi-photo chapter
  useEffect(() => {
    if (!activeSlides || activeSlides.length <= 1 || !isAutoPlaying) return;
    const timer = setInterval(() => {
      setLightboxSlideState(([curr]) => [
        (curr + 1) % activeSlides.length,
        1,
      ]);
    }, 4200);
    return () => clearInterval(timer);
  }, [activeSlides, isAutoPlaying]);

  // Keyboard shortcuts
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') handleNextSlideOrChapter();
      if (e.key === 'ArrowLeft') handlePrevSlideOrChapter();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handleNextSlideOrChapter, handlePrevSlideOrChapter]);

  const currentLightboxPhoto = activeSlides
    ? activeSlides[lightboxSlide % activeSlides.length]
    : null;

  return (
    <section id="memories" className="section-container">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginBottom: '52px',
        }}
      >
        <span className="section-eyebrow">
          <Camera size={14} />
          <span>Our Digital Scrapbook</span>
        </span>
        <h2 className="section-heading">Our Memories</h2>
        <p className="section-subtitle">
          A collection of moments we cherish — and space ready for all the
          photos and adventures still to come.
        </p>
      </motion.div>

      {/* Responsive Romantic Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '24px',
        }}
      >
        {MEMORY_ITEMS.map((item, index) => {
          const hasSlides = Array.isArray(item.slides) && item.slides.length > 1;

          return (
            <motion.article
              key={item.id}
              className="memory-card-interactive"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.72,
                delay: (index % 3) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              onClick={() => openChapter(index, 0)}
              role="button"
              tabIndex={0}
              aria-label={`View memory: ${item.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') openChapter(index, 0);
              }}
              style={{
                position: 'relative',
                borderRadius: '22px',
                overflow: 'hidden',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.38)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
              }}
            >
              {/* Visual Container */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16 / 9',
                  overflow: 'hidden',
                  background:
                    'radial-gradient(ellipse at center, rgba(89, 13, 34, 0.45) 0%, #140A0E 80%)',
                }}
              >
                {hasSlides ? (
                  <CardSlideshow
                    slides={item.slides}
                    onExpandAt={(startIdx) => openChapter(index, startIdx)}
                  />
                ) : item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      display: 'block',
                      transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                ) : (
                  <MemoryPlaceholderVisual item={item} />
                )}

                {/* Subtle expand pill */}
                <span
                  style={{
                    position: 'absolute',
                    top: '14px',
                    right: '14px',
                    zIndex: 4,
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(20, 10, 14, 0.72)',
                    border: '1px solid rgba(255, 179, 198, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFE5EC',
                    pointerEvents: 'none',
                  }}
                >
                  <Maximize2 size={13} />
                </span>
              </div>

              {/* Card Text Details */}
              <div
                style={{
                  padding: '20px 22px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  flex: 1,
                }}
              >
                <span
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#FFB3C6',
                  }}
                >
                  {item.date}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.48rem',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    lineHeight: 1.2,
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    fontWeight: 300,
                    lineHeight: 1.6,
                  }}
                >
                  {item.caption}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Click-to-Expand Slideshow Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            key="memory-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setSelectedIndex(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 80,
              background: 'rgba(12, 5, 8, 0.9)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '780px',
                maxHeight: '92vh',
                overflowY: 'auto',
                borderRadius: '26px',
                background: '#1C0B11',
                border: '1px solid rgba(255, 179, 198, 0.3)',
                boxShadow:
                  '0 32px 90px rgba(0, 0, 0, 0.72), 0 0 60px rgba(164, 19, 60, 0.28)',
              }}
            >
              {/* Top-right controls: Autoplay toggle (for slides) + Close */}
              <div
                style={{
                  position: 'absolute',
                  top: '14px',
                  right: '14px',
                  zIndex: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                {activeSlides && activeSlides.length > 1 && (
                  <button
                    type="button"
                    aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
                    onClick={() => setIsAutoPlaying((p) => !p)}
                    style={{
                      height: '36px',
                      padding: '0 12px',
                      borderRadius: '999px',
                      border: '1px solid rgba(255, 229, 236, 0.28)',
                      background: 'rgba(20, 10, 14, 0.72)',
                      backdropFilter: 'blur(8px)',
                      color: '#FFE5EC',
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    {isAutoPlaying ? <Pause size={13} /> : <Play size={13} />}
                    <span>{isAutoPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                )}

                <button
                  type="button"
                  aria-label="Close memory viewer"
                  onClick={() => setSelectedIndex(null)}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255, 229, 236, 0.3)',
                    background: 'rgba(20, 10, 14, 0.72)',
                    backdropFilter: 'blur(8px)',
                    color: '#FFFFFF',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Expanded Visual Stage */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16 / 9',
                  minHeight: '220px',
                  maxHeight: '62vh',
                  background: '#140A0E',
                  overflow: 'hidden',
                }}
              >
                {currentLightboxPhoto ? (
                  <AnimatePresence
                    initial={false}
                    custom={slideDir}
                    mode="popLayout"
                  >
                    <motion.div
                      key={currentLightboxPhoto.src}
                      custom={slideDir}
                      variants={SLIDE_VARIANTS}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.22}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -60) handleNextSlideOrChapter();
                        else if (info.offset.x > 60) handlePrevSlideOrChapter();
                      }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        cursor: 'grab',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {/* Blurred romantic ambient backdrop for portrait photos */}
                      <img
                        src={currentLightboxPhoto.src}
                        alt=""
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          inset: '-10%',
                          width: '120%',
                          height: '120%',
                          objectFit: 'cover',
                          filter: 'blur(26px) brightness(0.38)',
                          transform: 'scale(1.08)',
                          pointerEvents: 'none',
                        }}
                      />

                      {/* Full uncropped photo */}
                      <img
                        src={currentLightboxPhoto.src}
                        alt={currentLightboxPhoto.alt}
                        draggable={false}
                        style={{
                          position: 'relative',
                          zIndex: 2,
                          maxWidth: '100%',
                          maxHeight: '100%',
                          objectFit: 'contain',
                          display: 'block',
                          boxShadow: '0 14px 40px rgba(0, 0, 0, 0.5)',
                        }}
                      />
                    </motion.div>
                  </AnimatePresence>
                ) : selectedItem.image ? (
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      display: 'block',
                    }}
                  />
                ) : (
                  <MemoryPlaceholderVisual item={selectedItem} large />
                )}

                {/* Prev / Next Controls */}
                <button
                  type="button"
                  aria-label={activeSlides ? 'Previous photo' : 'Previous memory'}
                  onClick={handlePrevSlideOrChapter}
                  style={{
                    position: 'absolute',
                    left: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 10,
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255, 229, 236, 0.32)',
                    background: 'rgba(20, 10, 14, 0.68)',
                    backdropFilter: 'blur(8px)',
                    color: '#FFE5EC',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ChevronLeft size={21} />
                </button>

                <button
                  type="button"
                  aria-label={activeSlides ? 'Next photo' : 'Next memory'}
                  onClick={handleNextSlideOrChapter}
                  style={{
                    position: 'absolute',
                    right: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 10,
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255, 229, 236, 0.32)',
                    background: 'rgba(20, 10, 14, 0.68)',
                    backdropFilter: 'blur(8px)',
                    color: '#FFE5EC',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ChevronRight size={21} />
                </button>
              </div>

              {/* Thumbnail Strip for Multi-Photo Chapters */}
              {activeSlides && activeSlides.length > 1 && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    padding: '14px 20px 6px',
                    overflowX: 'auto',
                    background: 'rgba(20, 10, 14, 0.55)',
                    borderBottom: '1px solid rgba(255, 179, 198, 0.12)',
                  }}
                >
                  {activeSlides.map((slide, idx) => {
                    const isActive = idx === lightboxSlide;
                    return (
                      <button
                        key={slide.src}
                        type="button"
                        aria-label={`View photo ${idx + 1}`}
                        onClick={() =>
                          setLightboxSlideState(([curr]) => [
                            idx,
                            idx >= curr ? 1 : -1,
                          ])
                        }
                        style={{
                          position: 'relative',
                          width: '56px',
                          height: '42px',
                          flexShrink: 0,
                          borderRadius: '8px',
                          overflow: 'hidden',
                          padding: 0,
                          cursor: 'pointer',
                          border: isActive
                            ? '2px solid #FFB3C6'
                            : '1px solid rgba(255, 179, 198, 0.22)',
                          opacity: isActive ? 1 : 0.55,
                          transform: isActive ? 'scale(1.06)' : 'scale(1)',
                          boxShadow: isActive
                            ? '0 0 14px rgba(255, 179, 198, 0.45)'
                            : 'none',
                          transition:
                            'transform 0.25s ease, opacity 0.25s ease, border-color 0.25s ease',
                        }}
                      >
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: slide.objectPosition || 'center',
                            display: 'block',
                          }}
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Lightbox Caption & Chapter Navigation */}
              <div style={{ padding: '22px 28px 26px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '8px',
                    gap: '12px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.75rem',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: '#FFB3C6',
                    }}
                  >
                    {selectedItem.date}
                    {activeSlides
                      ? ` • Photo ${lightboxSlide + 1} of ${activeSlides.length}`
                      : ''}
                  </span>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                      type="button"
                      className="ghost-btn"
                      onClick={(e) => switchChapter(-1, e)}
                      style={{ padding: '5px 10px', fontSize: '0.72rem' }}
                    >
                      Prev Chapter
                    </button>
                    <button
                      type="button"
                      className="ghost-btn"
                      onClick={(e) => switchChapter(1, e)}
                      style={{ padding: '5px 10px', fontSize: '0.72rem' }}
                    >
                      Next Chapter
                    </button>
                  </div>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.8rem',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    marginBottom: '8px',
                  }}
                >
                  {selectedItem.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.96rem',
                    color: 'var(--text-secondary)',
                    fontWeight: 300,
                    lineHeight: 1.7,
                  }}
                >
                  {selectedItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
