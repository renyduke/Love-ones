import React, { useEffect, useRef, useState } from 'react';

/**
 * CustomCursor:
 * - Renders a subtle glowing ring that tracks the pointer on desktop devices.
 * - Spawns delicate glowing heart & sparkle particles along cursor movement.
 * - Drives a soft cursor-reactive ambient spotlight in the background.
 * - Automatically disables itself on touch / coarse pointer devices.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [trails, setTrails] = useState([]);

  const lastTrailTimeRef = useRef(0);
  const idRef = useRef(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine) and (min-width: 769px)');
    const updateEnabled = () => setEnabled(mediaQuery.matches);
    updateEnabled();
    mediaQuery.addEventListener('change', updateEnabled);
    return () => mediaQuery.removeEventListener('change', updateEnabled);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e) => {
      const { clientX: x, clientY: y } = e;
      setCursorPos({ x, y });

      // Detect hover over interactive elements
      const interactive = e.target.closest(
        'button, a, [role="button"], .memory-card-interactive'
      );
      setIsHovering(Boolean(interactive));

      // Throttle heart/glow trail particles for smooth performance
      const now = performance.now();
      if (now - lastTrailTimeRef.current > 68) {
        lastTrailTimeRef.current = now;
        const id = ++idRef.current;
        const isHeart = id % 3 === 0;
        const size = isHeart ? 11 + (id % 5) : 5 + (id % 4);
        const offsetX = ((id % 5) - 2) * 4;
        const offsetY = ((id % 3) - 1) * 4;

        setTrails((prev) => [
          ...prev.slice(-14),
          {
            id,
            x: x + offsetX,
            y: y + offsetY,
            size,
            isHeart,
            color: id % 2 === 0 ? '#FFB3C6' : '#FFE5EC',
          },
        ]);
      }
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [enabled]);

  // Clean up expired trail particles
  useEffect(() => {
    if (trails.length === 0) return;
    const timer = setTimeout(() => {
      setTrails((prev) => prev.slice(1));
    }, 850);
    return () => clearTimeout(timer);
  }, [trails]);

  if (!enabled) return null;

  return (
    <>
      {/* Cursor-reactive background ambient glow */}
      <div
        aria-hidden="true"
        className="ambient-spotlight"
        style={{
          background: `radial-gradient(520px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(164, 19, 60, 0.14), rgba(89, 13, 34, 0.05) 45%, transparent 72%)`,
        }}
      />

      {/* Glowing heart & sparkle cursor trail */}
      {trails.map((p) => (
        <span
          key={p.id}
          aria-hidden="true"
          className="cursor-particle"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
          }}
        >
          {p.isHeart ? (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill={p.color}
              style={{ filter: 'drop-shadow(0 0 6px rgba(255, 179, 198, 0.7))' }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <span
              style={{
                display: 'block',
                width: `${p.size}px`,
                height: `${p.size}px`,
                borderRadius: '50%',
                background: p.color,
                boxShadow: '0 0 10px rgba(255, 179, 198, 0.85)',
              }}
            />
          )}
        </span>
      ))}

      {/* Subtle outer halo cursor ring */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: isHovering ? '38px' : '24px',
          height: isHovering ? '38px' : '24px',
          borderRadius: '50%',
          border: `1.5px solid ${
            isHovering ? 'rgba(255, 229, 236, 0.85)' : 'rgba(255, 179, 198, 0.45)'
          }`,
          background: isHovering
            ? 'rgba(164, 19, 60, 0.14)'
            : 'transparent',
          boxShadow: isHovering
            ? '0 0 20px rgba(255, 179, 198, 0.35)'
            : '0 0 10px rgba(164, 19, 60, 0.25)',
          transform: `translate3d(${cursorPos.x - (isHovering ? 19 : 12)}px, ${
            cursorPos.y - (isHovering ? 19 : 12)
          }px, 0) scale(${isPressed ? 0.84 : 1})`,
          transition:
            'width 0.22s ease, height 0.22s ease, border-color 0.22s ease, background 0.22s ease, transform 0.06s linear',
          pointerEvents: 'none',
          zIndex: 9999,
        }}
      />
    </>
  );
}
