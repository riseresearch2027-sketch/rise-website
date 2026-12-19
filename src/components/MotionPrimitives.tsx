import React, { useRef } from 'react';
import { motion, useInView, useScroll, useSpring, useTransform } from 'framer-motion';

/** Editorial luxury cubic-bezier curve inspired by Awwwards SOTD sites */
export const RISE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Razor-thin GPU-scaled reading progress bar attached to the sticky header.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="h-[2.5px] w-full bg-gradient-to-r from-[#EE3A21] via-[#E85404] to-[#F78F20]"
    />
  );
};

/**
 * Clipped baseline mask reveal for display headlines — slides up cleanly
 * from inside an overflow-hidden frame. Uses useInView on the un-translated
 * outer wrapper so IntersectionObserver always fires reliably.
 */
export const MaskReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
  onMount?: boolean;
}> = ({ children, delay = 0, className = '', onMount = false }) => {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(wrapperRef, { once: true, amount: 'some' });

  if (onMount) {
    return (
      <span className={`block overflow-hidden ${className}`}>
        <motion.span
          className="block will-change-transform"
          initial={{ y: '108%', opacity: 0.15 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.9, delay, ease: RISE_EASE }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <span ref={wrapperRef} className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '105%', opacity: 0.15 }}
        animate={inView ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0.15 }}
        transition={{ duration: 0.8, delay, ease: RISE_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
};

/**
 * Subtle vertical reveal for copy blocks, cards, and staggered list items.
 * Observes the un-translated outer container so elements never get stuck invisible.
 */
export const ScrollReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  onMount?: boolean;
}> = ({ children, delay = 0, y = 24, className = '', onMount = false }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  if (onMount) {
    return (
      <motion.div
        className={`will-change-transform ${className}`}
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay, ease: RISE_EASE }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="h-full w-full will-change-transform"
        initial={{ opacity: 0, y }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
        transition={{ duration: 0.78, delay, ease: RISE_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Animated orange vertical section accent bar drawing downward into place.
 */
export const SectionRule: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  return (
    <motion.span
      ref={ref}
      aria-hidden="true"
      className={`h-[21px] w-[4px] origin-top rounded-[1px] bg-[#E85404] ${className}`}
      initial={{ scaleY: 0 }}
      animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
      transition={{ duration: 0.55, ease: RISE_EASE }}
    />
  );
};

/**
 * Awwwards-style GPU clip-path curtain unveil for photography cards & grids.
 */
export const ClipReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  radius?: string;
  className?: string;
}> = ({ children, delay = 0, radius = '12px', className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="h-full w-full will-change-transform"
        initial={{
          clipPath: `inset(10% 0% 0% 0% round ${radius})`,
          opacity: 0.25,
        }}
        animate={
          inView
            ? { clipPath: `inset(0% 0% 0% 0% round ${radius})`, opacity: 1 }
            : { clipPath: `inset(10% 0% 0% 0% round ${radius})`, opacity: 0.25 }
        }
        transition={{ duration: 0.85, delay, ease: RISE_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Scrubbed "Zoom-Out / Settle" frame for signature showcase cards
 * (Research banner, Regional AP map card, Mission CTA).
 */
export const ScrollScaleFrame: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'start 42%'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.965, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.65, 0.96, 1]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scale, y, opacity }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Continuous scroll-linked vertical parallax layer (GPU translateY only).
 */
export const ParallaxDepth: React.FC<{
  children: React.ReactNode;
  offset?: number;
  className?: string;
}> = ({ children, offset = 28, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};
