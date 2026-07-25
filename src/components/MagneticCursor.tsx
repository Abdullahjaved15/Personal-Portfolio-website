import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const MagneticCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouchDevice || prefersReducedMotion) {
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      gsap.to(dot, {
        x: mouseX,
        y: mouseY,
        duration: 0.08,
        ease: 'power2.out',
      });

      gsap.to(ring, {
        x: mouseX,
        y: mouseY,
        duration: 0.25,
        ease: 'power2.out',
      });
    };

    const handleElementHover = () => {
      gsap.to(ring, {
        scale: 1.8,
        borderColor: '#06B6D4',
        backgroundColor: 'rgba(6, 182, 212, 0.12)',
        duration: 0.2,
      });
    };

    const handleElementLeave = () => {
      gsap.to(ring, {
        scale: 1,
        borderColor: 'rgba(6, 182, 212, 0.45)',
        backgroundColor: 'transparent',
        duration: 0.2,
      });
    };

    window.addEventListener('mousemove', onMouseMove);

    const interactiveTargets = document.querySelectorAll('button, a, .glass-card-hover, input, textarea');
    interactiveTargets.forEach((el) => {
      el.addEventListener('mouseenter', handleElementHover);
      el.addEventListener('mouseleave', handleElementLeave);
    });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      interactiveTargets.forEach((el) => {
        el.removeEventListener('mouseenter', handleElementHover);
        el.removeEventListener('mouseleave', handleElementLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 bg-cyan-400 rounded-full pointer-events-none z-[9999] hidden md:block shadow-[0_0_8px_#06B6D4]"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 rounded-full border border-cyan-500/50 pointer-events-none z-[9998] hidden md:block transition-transform duration-75"
      />
    </>
  );
};
