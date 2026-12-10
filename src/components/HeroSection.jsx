import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Heart, ChevronDown, Sparkles } from 'lucide-react';
import couplePhoto from '../assets/couple-photo.jpg';
import { ANNIVERSARY_META } from '../data/anniversaryData';

const FRAME_HEARTS = [
  { top: '-14px', left: '8%', size: 18, delay: 0, duration: 4.4, color: '#FFB3C6' },
  { top: '18%', right: '-16px', size: 15, delay: 1.1, duration: 5.2, color: '#A4133C' },
  { bottom: '16%', left: '-14px', size: 14, delay: 0.6, duration: 4.8, color: '#FFE5EC' },
  { bottom: '-14px', right: '10%', size: 20, delay: 1.8, duration: 5.0, color: '#FFB3C6' },
];

export default function HeroSection() {
  const heroRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 769px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Gentle cinematic parallax on desktop only (keeps mobile scrolling 60fps native)
  const glowY = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? 80 : 0]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? 32 : 0]);

  return (
    <section
      id="our-story"
      ref={heroRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '108px 20px 72px',
        zIndex: 2,
      }}
    >
      {/* Parallax Cinematic Rose-Burgundy Ambient Halo */}
      <motion.div
        aria-hidden="true"
        style={{
          y: glowY,
          position: 'absolute',
          top: '18%',
          left: '50%',
          x: '-50%',
          width: 'min(900px, 95vw)',
          height: 'min(520px, 65vh)',
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse at center, rgba(164, 19, 60, 0.34) 0%, rgba(89, 13, 34, 0.16) 42%, transparent 72%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: '940px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {/* Animated Milestone Label */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px 20px',
            borderRadius: '999px',
            background: 'rgba(89, 13, 34, 0.42)',
            border: '1px solid rgba(255, 179, 198, 0.28)',
            backdropFilter: 'blur(12px)',
            marginBottom: '22px',
            boxShadow: '0 8px 28px rgba(0, 0, 0, 0.32)',
          }}
        >
          <Sparkles size={13} color="#FFB3C6" />
          <span
            style={{
              fontSize: 'clamp(0.72rem, 1.8vw, 0.82rem)',
              fontWeight: 500,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#FFE5EC',
            }}
          >
            {ANNIVERSARY_META.milestoneLabel}
          </span>
          <Sparkles size={13} color="#FFB3C6" />
        </motion.div>

        {/* Main Romantic Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="shimmer-text"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.7rem, 7vw, 4.8rem)',
            fontWeight: 600,
            lineHeight: 1.08,
            letterSpacing: '-0.015em',
            marginBottom: '16px',
            textShadow: '0 10px 40px rgba(164, 19, 60, 0.32)',
          }}
        >
          {ANNIVERSARY_META.heroTitle}
        </motion.h1>

        {/* Romantic Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: 'clamp(0.98rem, 2vw, 1.14rem)',
            color: 'var(--text-secondary)',
            maxWidth: '610px',
            fontWeight: 300,
            lineHeight: 1.7,
            marginBottom: '40px',
          }}
        >
          {ANNIVERSARY_META.heroSubtitle}
        </motion.p>

        {/* CENTERPIECE PHOTOGRAPH — Uncropped, Preserved, Luminously Framed */}
        <motion.div
          style={{ y: photoY, position: 'relative', width: '100%', maxWidth: '820px' }}
          initial={{ opacity: 0, scale: 0.95, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Delicate floating hearts orbiting the outer edges of the frame */}
          {FRAME_HEARTS.map((fh, idx) => (
            <motion.span
              key={idx}
              aria-hidden="true"
              animate={{
                y: [0, -10, 0],
                scale: [1, 1.12, 1],
                opacity: [0.6, 0.95, 0.6],
              }}
              transition={{
                duration: fh.duration,
                delay: fh.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                position: 'absolute',
                top: fh.top,
                bottom: fh.bottom,
                left: fh.left,
                right: fh.right,
                zIndex: 4,
                pointerEvents: 'none',
                filter: 'drop-shadow(0 0 10px rgba(255, 179, 198, 0.55))',
              }}
            >
              <Heart size={fh.size} fill={fh.color} color={fh.color} />
            </motion.span>
          ))}

          {/* Outer luminous burgundy-rose bezel */}
          <div
            className="animate-glow-pulse"
            style={{
              position: 'relative',
              padding: 'clamp(10px, 1.8vw, 16px)',
              borderRadius: '26px',
              background:
                'linear-gradient(145deg, rgba(255, 179, 198, 0.28) 0%, rgba(164, 19, 60, 0.32) 48%, rgba(89, 13, 34, 0.55) 100%)',
              border: '1px solid rgba(255, 229, 236, 0.28)',
            }}
          >
            {/* Inner photo mat preserving the full original landscape composition */}
            <div
              style={{
                position: 'relative',
                borderRadius: '18px',
                overflow: 'hidden',
                backgroundColor: '#140A0E',
                boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08)',
              }}
            >
              <motion.img
                src={couplePhoto}
                alt="Us together — celebrating 38 months of love"
                initial={{ scale: 1.04, filter: 'brightness(0.85)' }}
                animate={{ scale: 1, filter: 'brightness(1)' }}
                transition={{ duration: 1.4, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  objectFit: 'contain',
                }}
              />

              {/* Subtle cinematic bottom vignette for depth without touching the subjects */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  boxShadow: 'inset 0 0 42px rgba(20, 10, 14, 0.32)',
                }}
              />
            </div>

            {/* Minimalist keepsake caption bar beneath the photograph */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 10px 4px',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(1rem, 2.2vw, 1.2rem)',
                  color: '#FFE5EC',
                  letterSpacing: '0.02em',
                }}
              >
                My favorite smile, my favorite place.
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.76rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: '#FFB3C6',
                }}
              >
                <Heart size={12} fill="#FFB3C6" color="#FFB3C6" />
                Month 38
              </span>
            </div>
          </div>
        </motion.div>

        {/* Scroll down invitation */}
        <motion.a
          href="#love-letter"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.25 }}
          style={{
            marginTop: '46px',
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            textDecoration: 'none',
            color: 'var(--text-muted)',
            fontSize: '0.78rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
          }}
        >
          <span>Read My Letter</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={18} color="#FFB3C6" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
