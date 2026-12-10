import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { ANNIVERSARY_META } from '../data/anniversaryData';

/**
 * IntroScreen — The Interactive Anniversary Surprise Opening
 * 1. Dark romantic atmosphere with a glowing wax-sealed envelope.
 * 2. Clicking "Open Your Surprise ❤️" breaks the seal, lifts the 3D envelope flap,
 *    slides out a keepsake card, bursts soft hearts, and transitions smoothly
 *    into the main website.
 */
export default function IntroScreen({ onReveal }) {
  const [stage, setStage] = useState('closed'); // 'closed' | 'opening' | 'fading'

  const handleOpen = () => {
    if (stage !== 'closed') return;
    setStage('opening');

    // Allow the envelope flap + card rise + heart burst to play smoothly
    setTimeout(() => {
      setStage('fading');
    }, 1550);

    setTimeout(() => {
      onReveal();
    }, 2250);
  };

  const burstHearts = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * Math.PI * 2;
    const distance = 95 + (i % 3) * 45;
    return {
      id: i,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance - 35,
      scale: 0.65 + (i % 4) * 0.22,
      rotate: (i % 2 === 0 ? 1 : -1) * (15 + i * 7),
      color: i % 2 === 0 ? '#FFB3C6' : '#A4133C',
    };
  });

  return (
    <motion.section
      key="intro-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: stage === 'fading' ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        background:
          'radial-gradient(ellipse 75% 60% at 50% 45%, rgba(89, 13, 34, 0.55) 0%, rgba(20, 10, 14, 0.96) 72%, #140A0E 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Ambient cinematic glow behind envelope */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: stage === 'opening' ? [1, 1.45, 1.8] : [1, 1.08, 1],
          opacity: stage === 'opening' ? [0.45, 0.78, 0.35] : [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: stage === 'opening' ? 1.4 : 4.5,
          repeat: stage === 'opening' ? 0 : Infinity,
          ease: 'easeInOut',
        }}
        style={{
          position: 'absolute',
          width: 'min(480px, 85vw)',
          height: 'min(480px, 85vw)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(164, 19, 60, 0.42) 0%, rgba(89, 13, 34, 0.16) 45%, transparent 72%)',
          filter: 'blur(26px)',
          pointerEvents: 'none',
        }}
      />

      {/* Top subtle dedication label */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: stage === 'opening' ? 0 : 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="section-eyebrow"
        style={{ marginBottom: '34px' }}
      >
        <Sparkles size={14} />
        <span>For My Favorite Person</span>
        <Sparkles size={14} />
      </motion.div>

      {/* Interactive Luxury Envelope */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{
          opacity: 1,
          scale: stage === 'opening' ? 1.04 : 1,
          y: 0,
        }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        aria-label="Open your 38th monthsary surprise envelope"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') handleOpen();
        }}
        className={stage === 'closed' ? 'animate-float-gentle' : ''}
        style={{
          position: 'relative',
          width: 'min(320px, 82vw)',
          height: '212px',
          cursor: stage === 'closed' ? 'pointer' : 'default',
          perspective: '1100px',
          marginBottom: '44px',
        }}
      >
        {/* Bursting hearts upon opening */}
        <AnimatePresence>
          {stage !== 'closed' &&
            burstHearts.map((bh) => (
              <motion.span
                key={bh.id}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.2, rotate: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  x: bh.x,
                  y: bh.y,
                  scale: [0.2, bh.scale, 0.5],
                  rotate: bh.rotate,
                }}
                transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '45%',
                  pointerEvents: 'none',
                  zIndex: 20,
                }}
              >
                <Heart
                  size={18}
                  fill={bh.color}
                  color={bh.color}
                  style={{ filter: 'drop-shadow(0 0 8px rgba(255, 179, 198, 0.65))' }}
                />
              </motion.span>
            ))}
        </AnimatePresence>

        {/* Envelope back base */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '18px',
            background: 'linear-gradient(155deg, #3C0919 0%, #260610 100%)',
            border: '1px solid rgba(255, 179, 198, 0.26)',
            boxShadow:
              '0 28px 64px rgba(0, 0, 0, 0.65), 0 0 42px rgba(164, 19, 60, 0.32)',
          }}
        />

        {/* Rising keepsake letter inside envelope */}
        <motion.div
          initial={{ y: 12, opacity: 0.92 }}
          animate={
            stage !== 'closed'
              ? { y: -88, opacity: 1, scale: 1.03 }
              : { y: 12, opacity: 0.92, scale: 1 }
          }
          transition={{ duration: 0.95, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            left: '18px',
            right: '18px',
            top: '16px',
            height: '176px',
            borderRadius: '12px',
            background:
              'linear-gradient(160deg, #FFF8FA 0%, #FFE5EC 65%, #FFD4E0 100%)',
            border: '1px solid rgba(255, 255, 255, 0.85)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.35)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '18px',
            textAlign: 'center',
            zIndex: 4,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.68rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#A4133C',
              marginBottom: '6px',
              fontWeight: 600,
            }}
          >
            38th Monthsary
          </span>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.55rem',
              fontWeight: 600,
              fontStyle: 'italic',
              color: '#590D22',
              lineHeight: 1.15,
            }}
          >
            38 Months With You
          </span>
          <Heart
            size={16}
            fill="#A4133C"
            color="#A4133C"
            style={{ marginTop: '10px' }}
          />
        </motion.div>

        {/* Envelope front lower pocket (left/right/bottom folds) */}
        <svg
          viewBox="0 0 320 212"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            zIndex: 6,
            borderRadius: '18px',
            pointerEvents: 'none',
          }}
        >
          <defs>
            <linearGradient id="envLeft" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6D112C" />
              <stop offset="100%" stopColor="#4A0A1D" />
            </linearGradient>
            <linearGradient id="envRight" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#771230" />
              <stop offset="100%" stopColor="#4F0B1F" />
            </linearGradient>
            <linearGradient id="envBottom" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#851335" />
              <stop offset="100%" stopColor="#590D22" />
            </linearGradient>
          </defs>
          <polygon points="0,0 160,118 0,212" fill="url(#envLeft)" />
          <polygon points="320,0 160,118 320,212" fill="url(#envRight)" />
          <polygon points="0,212 160,104 320,212" fill="url(#envBottom)" />
          <polyline
            points="0,212 160,104 320,212"
            fill="none"
            stroke="rgba(255, 179, 198, 0.28)"
            strokeWidth="1.2"
          />
        </svg>

        {/* 3D Animated Top Flap */}
        <motion.div
          initial={{ rotateX: 0 }}
          animate={{ rotateX: stage !== 'closed' ? -175 : 0 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '122px',
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
            zIndex: stage !== 'closed' ? 2 : 8,
            pointerEvents: 'none',
          }}
        >
          <svg
            viewBox="0 0 320 122"
            preserveAspectRatio="none"
            style={{
              width: '100%',
              height: '100%',
              filter: 'drop-shadow(0 8px 14px rgba(0, 0, 0, 0.35))',
            }}
          >
            <defs>
              <linearGradient id="envFlap" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9A153B" />
                <stop offset="100%" stopColor="#650E27" />
              </linearGradient>
            </defs>
            <path
              d="M 14,0 L 306,0 Q 320,0 318,12 L 160,118 L 2,12 Q 0,0 14,0 Z"
              fill="url(#envFlap)"
              stroke="rgba(255, 179, 198, 0.3)"
              strokeWidth="1.2"
            />
          </svg>
        </motion.div>

        {/* Glowing Burgundy Wax Seal */}
        <motion.div
          animate={
            stage !== 'closed'
              ? { scale: 1.35, opacity: 0 }
              : { scale: [1, 1.06, 1], opacity: 1 }
          }
          transition={
            stage !== 'closed'
              ? { duration: 0.35 }
              : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{
            position: 'absolute',
            left: '50%',
            top: '51%',
            transform: 'translate(-50%, -50%)',
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle at 35% 30%, #D92658 0%, #A4133C 52%, #590D22 100%)',
            border: '1.5px solid rgba(255, 229, 236, 0.55)',
            boxShadow:
              '0 6px 22px rgba(0, 0, 0, 0.55), 0 0 22px rgba(255, 179, 198, 0.42)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.12rem',
              fontWeight: 700,
              color: '#FFE5EC',
              lineHeight: 1,
            }}
          >
            38
          </span>
          <Heart size={10} fill="#FFE5EC" color="#FFE5EC" style={{ marginTop: '2px' }} />
        </motion.div>
      </motion.div>

      {/* Romantic Teaser Message & CTA */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{
          opacity: stage === 'opening' ? 0 : 1,
          y: stage === 'opening' ? 10 : 0,
        }}
        transition={{ duration: 0.75, delay: 0.25 }}
        style={{
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
          maxWidth: '480px',
          zIndex: 10,
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.9rem, 5vw, 2.85rem)',
            fontWeight: 500,
            fontStyle: 'italic',
            color: 'var(--pure-white)',
            lineHeight: 1.2,
            textShadow: '0 4px 28px rgba(164, 19, 60, 0.45)',
          }}
        >
          {ANNIVERSARY_META.introTeaser}
        </h1>

        <button
          type="button"
          className="romantic-btn"
          onClick={handleOpen}
          disabled={stage !== 'closed'}
          style={{ fontSize: '1.02rem', padding: '16px 38px' }}
        >
          <span>{ANNIVERSARY_META.introButton}</span>
        </button>

        <p
          style={{
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
            letterSpacing: '0.08em',
          }}
        >
          Tap the envelope or button to open
        </p>
      </motion.div>
    </motion.section>
  );
}
