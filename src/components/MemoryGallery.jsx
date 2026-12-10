import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
      {/* Ambient soft glow orb */}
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

      {/* Decorative subtle double-ring */}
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

export default function MemoryGallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedItem =
    selectedIndex !== null ? MEMORY_ITEMS[selectedIndex] : null;

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % MEMORY_ITEMS.length
    );
  };

  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + MEMORY_ITEMS.length) % MEMORY_ITEMS.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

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
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '24px',
        }}
      >
        {MEMORY_ITEMS.map((item, index) => (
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
            onClick={() => setSelectedIndex(index)}
            role="button"
            tabIndex={0}
            aria-label={`View memory: ${item.title}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setSelectedIndex(index);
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
                aspectRatio: '4 / 3',
                overflow: 'hidden',
              }}
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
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
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'rgba(20, 10, 14, 0.56)',
                  border: '1px solid rgba(255, 179, 198, 0.25)',
                  backdropFilter: 'blur(8px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFE5EC',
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
        ))}
      </div>

      {/* Click-to-Expand Lightbox Modal */}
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
              background: 'rgba(12, 5, 8, 0.88)',
              backdropFilter: 'blur(14px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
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
                maxWidth: '720px',
                borderRadius: '26px',
                overflow: 'hidden',
                background: '#1C0B11',
                border: '1px solid rgba(255, 179, 198, 0.3)',
                boxShadow:
                  '0 32px 90px rgba(0, 0, 0, 0.72), 0 0 60px rgba(164, 19, 60, 0.28)',
              }}
            >
              {/* Close button */}
              <button
                type="button"
                aria-label="Close memory viewer"
                onClick={() => setSelectedIndex(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  zIndex: 10,
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  border: '1px solid rgba(255, 229, 236, 0.3)',
                  background: 'rgba(20, 10, 14, 0.72)',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={18} />
              </button>

              {/* Expanded Visual */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16 / 10',
                  background: '#140A0E',
                }}
              >
                {selectedItem.image ? (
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
                  aria-label="Previous memory"
                  onClick={handlePrev}
                  style={{
                    position: 'absolute',
                    left: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255, 229, 236, 0.28)',
                    background: 'rgba(20, 10, 14, 0.65)',
                    color: '#FFE5EC',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  aria-label="Next memory"
                  onClick={handleNext}
                  style={{
                    position: 'absolute',
                    right: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255, 229, 236, 0.28)',
                    background: 'rgba(20, 10, 14, 0.65)',
                    color: '#FFE5EC',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Lightbox Caption */}
              <div style={{ padding: '24px 28px 28px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '8px',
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
                  </span>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {selectedIndex + 1} / {MEMORY_ITEMS.length}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.8rem',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    marginBottom: '10px',
                  }}
                >
                  {selectedItem.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.98rem',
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
