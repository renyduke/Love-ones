import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { FINAL_SURPRISE } from '../data/anniversaryData';

export default function FinalSurprise({ onCelebrate }) {
  const [revealed, setRevealed] = useState(false);

  const handleRevealSecret = () => {
    if (revealed) return;
    setRevealed(true);
    if (onCelebrate) onCelebrate();
  };

  const burstParticles = Array.from({ length: 22 }, (_, i) => {
    const angle = (i / 22) * Math.PI * 2;
    const distance = 90 + (i % 4) * 42;
    return {
      id: i,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      size: 10 + (i % 4) * 4,
      color: i % 3 === 0 ? '#FFE5EC' : i % 2 === 0 ? '#FFB3C6' : '#A4133C',
    };
  });

  return (
    <section
      id="forever"
      className="section-container"
      style={{
        paddingTop: '96px',
        paddingBottom: '128px',
        textAlign: 'center',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          maxWidth: '780px',
          margin: '0 auto',
          padding: 'clamp(42px, 6vw, 72px) clamp(24px, 5vw, 56px)',
          borderRadius: '30px',
          background:
            'radial-gradient(ellipse 90% 80% at 50% 25%, rgba(164, 19, 60, 0.28) 0%, rgba(33, 11, 19, 0.88) 65%, rgba(20, 10, 14, 0.94) 100%)',
          border: '1px solid rgba(255, 179, 198, 0.26)',
          boxShadow:
            '0 28px 80px rgba(0, 0, 0, 0.58), 0 0 70px rgba(164, 19, 60, 0.22)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Growing & Glowing Animated Heart Centerpiece */}
        <div
          style={{
            position: 'relative',
            width: '124px',
            height: '124px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '32px',
          }}
        >
          {/* Radiant concentric pulse rings */}
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '14px',
              borderRadius: '50%',
              border: '1px solid rgba(255, 179, 198, 0.45)',
              animation: 'ringExpand 3.2s cubic-bezier(0.22, 1, 0.36, 1) infinite',
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '14px',
              borderRadius: '50%',
              border: '1px solid rgba(164, 19, 60, 0.55)',
              animation:
                'ringExpand 3.2s cubic-bezier(0.22, 1, 0.36, 1) 1.6s infinite',
            }}
          />

          {/* Soft glow core */}
          <motion.div
            animate={{
              scale: revealed ? [1, 1.35, 1.2] : [0.92, 1.12, 0.92],
              opacity: revealed ? [0.65, 0.95, 0.78] : [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: revealed ? 1.8 : 3.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              position: 'absolute',
              width: '92px',
              height: '92px',
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(255, 179, 198, 0.5) 0%, rgba(164, 19, 60, 0.45) 48%, transparent 72%)',
              filter: 'blur(12px)',
            }}
          />

          {/* Heart icon that gradually grows when scrolled in & glows brighter on reveal */}
          <motion.div
            initial={{ scale: 0.65, opacity: 0 }}
            whileInView={{ scale: revealed ? 1.24 : 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="animate-heartbeat"
            style={{ position: 'relative', zIndex: 2 }}
          >
            <Heart
              size={58}
              fill="#A4133C"
              color="#FFE5EC"
              strokeWidth={1.4}
            />
          </motion.div>

          {/* Celebratory heart burst when "One More Thing..." is clicked */}
          <AnimatePresence>
            {revealed &&
              burstParticles.map((bp) => (
                <motion.span
                  key={bp.id}
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.2 }}
                  animate={{
                    opacity: [0, 1, 0],
                    x: bp.x,
                    y: bp.y,
                    scale: [0.2, 1.1, 0.4],
                  }}
                  transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    position: 'absolute',
                    pointerEvents: 'none',
                    zIndex: 5,
                  }}
                >
                  <Heart size={bp.size} fill={bp.color} color={bp.color} />
                </motion.span>
              ))}
          </AnimatePresence>
        </div>

        {/* Lead Romantic Toast */}
        <p
          style={{
            fontSize: 'clamp(1.02rem, 2.1vw, 1.2rem)',
            color: 'var(--text-secondary)',
            maxWidth: '560px',
            fontWeight: 300,
            lineHeight: 1.75,
            marginBottom: '18px',
          }}
        >
          {FINAL_SURPRISE.leadMessage}
        </p>

        {/* Celebration Heading */}
        <h2
          className="shimmer-text"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.15rem, 5.5vw, 3.45rem)',
            fontWeight: 600,
            lineHeight: 1.14,
            marginBottom: '36px',
          }}
        >
          {FINAL_SURPRISE.celebrationTitle}
        </h2>

        {/* Interactive Final Button or Secret Message Reveal */}
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.button
              key="one-more-thing-btn"
              type="button"
              className="romantic-btn"
              onClick={handleRevealSecret}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              exit={{ opacity: 0, scale: 0.9, y: -8 }}
              transition={{ duration: 0.3 }}
              style={{ fontSize: '1.04rem', padding: '16px 38px' }}
            >
              <Sparkles size={17} />
              <span>{FINAL_SURPRISE.buttonLabel}</span>
            </motion.button>
          ) : (
            <motion.div
              key="secret-message-card"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              style={{
                padding: '28px 34px',
                borderRadius: '20px',
                background: 'rgba(89, 13, 34, 0.48)',
                border: '1px solid rgba(255, 229, 236, 0.36)',
                boxShadow:
                  '0 12px 40px rgba(164, 19, 60, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.18)',
                maxWidth: '580px',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(1.45rem, 3.4vw, 2rem)',
                  fontWeight: 500,
                  color: '#FFFFFF',
                  lineHeight: 1.38,
                  textShadow: '0 4px 20px rgba(255, 179, 198, 0.32)',
                }}
              >
                &ldquo;{FINAL_SURPRISE.secretMessage}&rdquo;
              </p>
              <div
                style={{
                  marginTop: '14px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.78rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#FFB3C6',
                }}
              >
                <Heart size={12} fill="#FFB3C6" color="#FFB3C6" />
                <span>Always &amp; Forever</span>
                <Heart size={12} fill="#FFB3C6" color="#FFB3C6" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Subtle Footer */}
      <footer
        style={{
          marginTop: '64px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--text-muted)',
          fontSize: '0.82rem',
        }}
      >
        <div className="romantic-divider" style={{ marginBottom: '12px' }}>
          <span className="romantic-divider-line" />
          <Heart size={13} fill="#A4133C" color="#FFB3C6" />
          <span className="romantic-divider-line" />
        </div>
        <span>Made with all my love for our 38th Monthsary</span>
      </footer>
    </section>
  );
}
