import React, { useEffect, useMemo, useState } from 'react';

/**
 * Ambient floating hearts and soft glowing particles.
 * Uses pure CSS keyframe animations on GPU-composited properties
 * and automatically scales down particle counts on mobile for 60fps scrolling.
 */
export default function FloatingHearts({ intensity = 'ambient' }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const heartCount = isMobile
    ? intensity === 'celebration'
      ? 12
      : intensity === 'intro'
      ? 9
      : 6
    : intensity === 'celebration'
    ? 28
    : intensity === 'intro'
    ? 18
    : 14;

  const particleCount = isMobile
    ? intensity === 'celebration'
      ? 14
      : 8
    : intensity === 'celebration'
    ? 32
    : intensity === 'intro'
    ? 24
    : 20;

  const hearts = useMemo(() => {
    const colors = ['#FFB3C6', '#FFE5EC', '#A4133C', '#FF7597'];
    return Array.from({ length: heartCount }, (_, i) => {
      const seed = (i + 1) * 137.508;
      const left = (seed * 1.7) % 100;
      const size = 10 + ((i * 7) % 14);
      const duration = 12 + ((i * 3.7) % 14);
      const delay = -((i * 2.3) % 16);
      const driftX = (i % 2 === 0 ? 1 : -1) * (14 + ((i * 9) % 28));
      const maxOpacity =
        intensity === 'celebration'
          ? 0.42 + (i % 4) * 0.1
          : 0.18 + (i % 4) * 0.08;

      return {
        id: `heart-${i}`,
        left: `${left.toFixed(2)}%`,
        size,
        duration: `${duration.toFixed(1)}s`,
        delay: `${delay.toFixed(1)}s`,
        driftX: `${driftX}px`,
        maxOpacity: maxOpacity.toFixed(2),
        color: colors[i % colors.length],
        blur: !isMobile && size < 14 ? '0.6px' : '0px',
      };
    });
  }, [heartCount, intensity, isMobile]);

  const particles = useMemo(() => {
    return Array.from({ length: particleCount }, (_, i) => {
      const left = ((i * 41.3 + 7) % 98) + 1;
      const top = ((i * 29.7 + 11) % 96) + 2;
      const size = 2 + (i % 4);
      const duration = 3.2 + ((i * 1.3) % 4.5);
      const delay = -((i * 0.9) % 5);
      const isPink = i % 3 !== 0;

      return {
        id: `spark-${i}`,
        left: `${left.toFixed(1)}%`,
        top: `${top.toFixed(1)}%`,
        size,
        duration: `${duration.toFixed(1)}s`,
        delay: `${delay.toFixed(1)}s`,
        background: isPink
          ? 'radial-gradient(circle, #FFE5EC 0%, rgba(255, 179, 198, 0) 70%)'
          : 'radial-gradient(circle, #FFFFFF 0%, rgba(164, 19, 60, 0) 70%)',
      };
    });
  }, [particleCount]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
        overflow: 'hidden',
      }}
    >
      {/* Subtle twinkling stardust particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="glow-particle-item"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size * 2.2}px`,
            height: `${p.size * 2.2}px`,
            background: p.background,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}

      {/* Softly rising translucent hearts */}
      {hearts.map((h) => (
        <span
          key={h.id}
          className="floating-heart-item"
          style={{
            left: h.left,
            animationDuration: h.duration,
            animationDelay: h.delay,
            '--drift-x': h.driftX,
            '--max-opacity': h.maxOpacity,
            filter: h.blur !== '0px' ? `blur(${h.blur})` : undefined,
          }}
        >
          <svg
            width={h.size}
            height={h.size}
            viewBox="0 0 24 24"
            fill={h.color}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </span>
      ))}
    </div>
  );
}
