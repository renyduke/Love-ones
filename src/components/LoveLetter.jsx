import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Heart, Feather, RotateCcw, FastForward } from 'lucide-react';
import { LOVE_LETTER } from '../data/anniversaryData';

/**
 * LoveLetter — Unfolding romantic stationery card with a gentle
 * typewriter animation that starts once scrolled into view.
 */
export default function LoveLetter() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });

  // Combine paragraphs with double-newline breaks for clean typing cadence
  const fullText = [
    LOVE_LETTER.salutation,
    ...LOVE_LETTER.paragraphs,
    LOVE_LETTER.closing,
  ].join('\n\n');

  const [charCount, setCharCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!isInView || isComplete) return;

    const timer = setInterval(() => {
      setCharCount((prev) => {
        if (prev >= fullText.length) {
          setIsComplete(true);
          clearInterval(timer);
          return fullText.length;
        }
        return prev + 2;
      });
    }, 22);

    return () => clearInterval(timer);
  }, [isInView, isComplete, fullText.length]);

  const handleRevealAll = () => {
    setCharCount(fullText.length);
    setIsComplete(true);
  };

  const handleReplay = () => {
    setIsComplete(false);
    setCharCount(0);
  };

  const visibleText = fullText.slice(0, charCount);
  const renderedBlocks = visibleText.split('\n\n');

  return (
    <section id="love-letter" className="section-container" ref={containerRef}>
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginBottom: '48px',
        }}
      >
        <span className="section-eyebrow">
          <Feather size={14} />
          <span>From My Heart</span>
        </span>
        <h2 className="section-heading">{LOVE_LETTER.heading}</h2>
      </motion.div>

      {/* Unfolding Stationery Letter Card */}
      <motion.div
        initial={{ opacity: 0, y: 36, rotateX: 10 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          maxWidth: '780px',
          margin: '0 auto',
          padding: 'clamp(30px, 5vw, 62px) clamp(24px, 5.5vw, 64px)',
          borderRadius: '26px',
          background:
            'linear-gradient(160deg, rgba(45, 14, 25, 0.86) 0%, rgba(25, 10, 16, 0.94) 55%, rgba(42, 11, 22, 0.88) 100%)',
          border: '1px solid rgba(255, 179, 198, 0.24)',
          boxShadow:
            '0 28px 80px rgba(0, 0, 0, 0.55), 0 0 60px rgba(164, 19, 60, 0.16), inset 0 1px 0 rgba(255, 229, 236, 0.16)',
          backdropFilter: 'blur(18px)',
          overflow: 'hidden',
        }}
      >
        {/* Subtle decorative inner border */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '12px',
            borderRadius: '18px',
            border: '1px solid rgba(255, 179, 198, 0.1)',
            pointerEvents: 'none',
          }}
        />

        {/* Soft glowing top-right radial accent */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-90px',
            right: '-90px',
            width: '260px',
            height: '260px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(164, 19, 60, 0.28) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        {/* Letter Top Controls & Wax Accent */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '30px',
            paddingBottom: '18px',
            borderBottom: '1px solid rgba(255, 179, 198, 0.14)',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #A4133C, #590D22)',
                border: '1px solid rgba(255, 229, 236, 0.35)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 16px rgba(164, 19, 60, 0.45)',
              }}
            >
              <Heart size={15} fill="#FFE5EC" color="#FFE5EC" />
            </span>
            <span
              style={{
                fontSize: '0.78rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#FFB3C6',
              }}
            >
              38th Monthsary Letter
            </span>
          </div>

          {!isComplete ? (
            <button
              type="button"
              className="ghost-btn"
              onClick={handleRevealAll}
              style={{ padding: '7px 14px', fontSize: '0.76rem' }}
            >
              <FastForward size={13} />
              <span>Show Full Letter</span>
            </button>
          ) : (
            <button
              type="button"
              className="ghost-btn"
              onClick={handleReplay}
              style={{ padding: '7px 14px', fontSize: '0.76rem' }}
            >
              <RotateCcw size={13} />
              <span>Replay Letter</span>
            </button>
          )}
        </div>

        {/* Typed Letter Content */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            minHeight: '340px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {renderedBlocks.map((block, index) => {
            const isSalutation = index === 0;
            const isClosing = index === LOVE_LETTER.paragraphs.length + 1;

            return (
              <p
                key={index}
                style={{
                  fontFamily:
                    isSalutation || isClosing
                      ? 'var(--font-display)'
                      : 'var(--font-body)',
                  fontStyle: isSalutation || isClosing ? 'italic' : 'normal',
                  fontSize: isSalutation
                    ? 'clamp(1.45rem, 3vw, 1.8rem)'
                    : isClosing
                    ? 'clamp(1.35rem, 2.8vw, 1.65rem)'
                    : 'clamp(0.98rem, 1.9vw, 1.06rem)',
                  fontWeight: isSalutation || isClosing ? 600 : 300,
                  color:
                    isSalutation || isClosing
                      ? '#FFE5EC'
                      : 'rgba(255, 245, 248, 0.88)',
                  lineHeight: isSalutation || isClosing ? 1.35 : 1.85,
                  letterSpacing: isSalutation || isClosing ? '0.01em' : '0.005em',
                }}
              >
                {block}
                {!isComplete && index === renderedBlocks.length - 1 && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    style={{
                      display: 'inline-block',
                      width: '2px',
                      height: '1.05em',
                      backgroundColor: '#FFB3C6',
                      marginLeft: '3px',
                      verticalAlign: 'text-bottom',
                    }}
                  />
                )}
              </p>
            );
          })}

          {/* Handwritten Signature appears gently once typing finishes */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isComplete ? 1 : 0, y: isComplete ? 0 : 10 }}
            transition={{ duration: 0.7 }}
            style={{
              marginTop: '14px',
              paddingTop: '18px',
              borderTop: '1px solid rgba(255, 179, 198, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-script)',
                fontSize: 'clamp(1.9rem, 4vw, 2.5rem)',
                color: '#FFB3C6',
                lineHeight: 1.1,
              }}
            >
              {LOVE_LETTER.signature}
            </span>
            <Heart
              size={18}
              fill="#A4133C"
              color="#FFB3C6"
              style={{ opacity: 0.85 }}
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
