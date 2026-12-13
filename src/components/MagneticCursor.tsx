import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

interface MagneticCursorProps {
  accentColor?: string;
}

/**
 * Clean, zero-stick, non-intrusive ambient cursor follower.
 * Uses pure GPU spring MotionValues with zero redundant React re-renders during mouse movement.
 */
export const MagneticCursor: React.FC<MagneticCursorProps> = ({
  accentColor = '#6C5CE7',
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const visibleRef = useRef(false);
  const hoveringRef = useRef(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const targetScale = useMotionValue(1);
  const targetOpacity = useMotionValue(0.4);

  const ringX = useSpring(mouseX, {
    stiffness: 780,
    damping: 42,
    mass: 0.14,
    restDelta: 0.001,
  });
  const ringY = useSpring(mouseY, {
    stiffness: 780,
    damping: 42,
    mass: 0.14,
    restDelta: 0.001,
  });
  const ringScale = useSpring(targetScale, {
    stiffness: 420,
    damping: 30,
    mass: 0.25,
    restDelta: 0.001,
  });
  const ringOpacity = useSpring(targetOpacity, {
    stiffness: 420,
    damping: 30,
    mass: 0.25,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const isCard = Boolean(target?.closest('[data-magnetic="card"]'));
      if (isCard !== hoveringRef.current) {
        hoveringRef.current = isCard;
        targetScale.set(isCard ? 1.9 : 1);
        targetOpacity.set(isCard ? 0.78 : 0.4);
      }
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY, targetScale, targetOpacity]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden hidden md:block">
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          scale: ringScale,
          opacity: ringOpacity,
          translateX: '-50%',
          translateY: '-50%',
          borderColor: accentColor,
        }}
        className="fixed top-0 left-0 w-6 h-6 rounded-full border-[1.5px] transform-gpu will-change-transform transition-colors duration-300"
      />
    </div>
  );
};
