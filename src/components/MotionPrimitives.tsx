import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

/** Tuned architectural deceleration curve inspired by editorial & luxury design systems */
export const RISE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const RISE_SNAP_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Top header progress hairline with silky spring damping */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div aria-hidden="true" className="relative h-[2.5px] w-full bg-[#0B1D3A]/8">
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-full w-full bg-gradient-to-r from-[#0B1D3A] via-[#B8924A] to-[#E5CB92]"
      />
    </div>
  );
};

/** Subtle minimal vertical gold scroll gauge on xl+ desktop right edge */
export const GoldScrollRail: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });
  const height = useTransform(smooth, [0, 1], ['0%', '100%']);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 220);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed right-3.5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center transition-opacity duration-500 xl:flex ${
        show ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="relative h-28 w-[2px] overflow-hidden rounded-full bg-[#0B1D3A]/12">
        <motion.div
          style={{ height }}
          className="w-full rounded-full bg-gradient-to-b from-[#0B1D3A] via-[#B8924A] to-[#E5CB92]"
        />
      </div>
    </div>
  );
};

/** Masked typographic slide-up reveal with descender padding so glyphs never clip */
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
      <span className={`block overflow-hidden pb-[0.14em] -mb-[0.14em] ${className}`}>
        <motion.span
          className="block will-change-transform"
          initial={{ y: '104%', opacity: 0.2 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.72, delay, ease: RISE_EASE }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <span ref={wrapperRef} className={`block overflow-hidden pb-[0.14em] -mb-[0.14em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '104%', opacity: 0.2 }}
        animate={inView ? { y: '0%', opacity: 1 } : { y: '104%', opacity: 0.2 }}
        transition={{ duration: 0.75, delay, ease: RISE_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
};

/** Directional fade + translate reveal attached to un-translated outer wrapper */
export const ScrollReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
  onMount?: boolean;
}> = ({ children, delay = 0, y = 26, x = 0, className = '', onMount = false }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  if (onMount) {
    return (
      <motion.div
        className={`will-change-transform ${className}`}
        initial={{ opacity: 0, y, x }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 0.8, delay, ease: RISE_EASE }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="h-full w-full will-change-transform"
        initial={{ opacity: 0, y, x }}
        animate={inView ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y, x }}
        transition={{ duration: 0.78, delay, ease: RISE_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/** Staggered grid wrapper for choreographed card waves */
export const StaggerGroup: React.FC<{
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}> = ({ children, className = '', stagger = 0.065, delayChildren = 0.04 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
  y?: number;
}> = ({ children, className = '', y = 24 }) => (
  <motion.div
    className={`h-full will-change-transform ${className}`}
    variants={{
      hidden: { opacity: 0, y, scale: 0.985 },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.72, ease: RISE_EASE },
      },
    }}
  >
    {children}
  </motion.div>
);

/** Vertical metallic gold eyebrow bar that draws down into view */
export const SectionRule: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  return (
    <motion.span
      ref={ref}
      aria-hidden="true"
      className={`h-[22px] w-[3.5px] origin-top rounded-[1px] bg-gradient-to-b from-[#CFA962] to-[#B8924A] ${className}`}
      initial={{ scaleY: 0 }}
      animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
      transition={{ duration: 0.58, ease: RISE_EASE }}
    />
  );
};

/** Horizontal architectural hairline divider that draws continuously with scroll */
export const ScrollRuleDraw: React.FC<{
  className?: string;
  tone?: 'gold' | 'navy' | 'light';
}> = ({ className = '', tone = 'gold' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'start 48%'],
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
  });

  const colorCls =
    tone === 'navy'
      ? 'bg-gradient-to-r from-[#0B1D3A] via-[#1F3B68] to-transparent'
      : tone === 'light'
      ? 'bg-gradient-to-r from-[#CFA962]/70 via-white/25 to-transparent'
      : 'bg-gradient-to-r from-[#B8924A] via-[#CFA962]/65 to-transparent';

  return (
    <div ref={ref} aria-hidden="true" className={`h-px w-full overflow-hidden ${className}`}>
      <motion.div style={{ scaleX, transformOrigin: '0% 50%' }} className={`h-full w-full ${colorCls}`} />
    </div>
  );
};

/** Architectural shutter clip-path reveal for photography & showcase cards */
export const ClipReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  radius?: string;
  className?: string;
}> = ({ children, delay = 0, radius = '16px', className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="h-full w-full will-change-transform"
        initial={{ clipPath: `inset(12% 0% 0% 0% round ${radius})`, opacity: 0.25, scale: 1.02 }}
        animate={
          inView
            ? { clipPath: `inset(0% 0% 0% 0% round ${radius})`, opacity: 1, scale: 1 }
            : { clipPath: `inset(12% 0% 0% 0% round ${radius})`, opacity: 0.25, scale: 1.02 }
        }
        transition={{ duration: 0.88, delay, ease: RISE_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/** Continuous scroll-linked gentle scale + elevation arrival */
export const ScrollScaleFrame: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'start 42%'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const scale = useTransform(smooth, [0, 1], [0.955, 1]);
  const y = useTransform(smooth, [0, 1], [30, 0]);
  const opacity = useTransform(smooth, [0, 0.35, 1], [0.6, 0.94, 1]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scale, y, opacity }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};

/** Continuous GPU-composited vertical parallax depth */
export const ParallaxDepth: React.FC<{
  children: React.ReactNode;
  offset?: number;
  className?: string;
}> = ({ children, offset = 20, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};

/** Subtle rotating/drifting background watermark driven by scroll */
export const ScrollWatermarkDrift: React.FC<{
  children: React.ReactNode;
  className?: string;
  rotateRange?: [number, number];
  yRange?: [number, number];
}> = ({ children, className = '', rotateRange = [-8, 12], yRange = [32, -32] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const rotate = useTransform(scrollYProgress, [0, 1], rotateRange);

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <motion.div style={{ y, rotate }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Scroll-linked word-by-word opacity sweep (signature editorial scroll effect).
 * Keeps full contrast when scrolled past and gracefully falls back for reduced motion.
 */
const WordSpan: React.FC<{
  word: string;
  index: number;
  total: number;
  progress: ReturnType<typeof useMotionValue<number>>;
}> = ({ word, index, total, progress }) => {
  const start = (index / total) * 0.78;
  const end = Math.min(1, start + 0.24);
  const opacity = useTransform(progress, [start, end], [0.24, 1]);

  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {word}
    </motion.span>
  );
};

export const ScrollWordReveal: React.FC<{
  text: string;
  className?: string;
}> = ({ text, className = '' }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 90%', 'start 42%'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 150, damping: 30 });
  const words = text.split(/\s+/).filter(Boolean);

  if (reduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={ref} className={className}>
      {words.map((word, idx) => (
        <WordSpan key={`${word}-${idx}`} word={word} index={idx} total={words.length} progress={smooth} />
      ))}
    </p>
  );
};

/** Smooth ease-out counting metric supporting commas & suffixes (e.g. "62+", "95,235", "90%") */
export const AnimatedMetric: React.FC<{
  value: string;
  className?: string;
}> = ({ value, className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduced) {
      setDisplay(value);
      return;
    }

    const match = value.match(/^([^\d]*)([\d,]+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const [, prefix, numRaw, suffix] = match;
    const hasComma = numRaw.includes(',');
    const target = Number(numRaw.replace(/,/g, ''));
    if (!Number.isFinite(target)) {
      setDisplay(value);
      return;
    }

    const duration = target > 1000 ? 1150 : 780;
    const startTs = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTs) / duration);
      // Cubic-out + slight quart settle for crisp executive finish
      const eased = 1 - Math.pow(1 - t, 4);
      const current = Math.round(eased * target);
      const formatted = hasComma ? current.toLocaleString('en-US') : String(current);
      setDisplay(`${prefix}${formatted}${suffix}`);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, reduced, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
};

/** Subtle mouse-tracking radial metallic-gold spotlight on executive cards (zero React re-renders) */
export const SpotlightCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  tone?: 'light' | 'dark';
}> = ({ children, className = '', tone = 'light' }) => {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const spotColor =
    tone === 'dark' ? 'rgba(207, 169, 98, 0.14)' : 'rgba(184, 146, 74, 0.11)';

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group/spot relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background: `radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), ${spotColor}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
