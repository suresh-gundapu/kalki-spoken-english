'use client';

import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

/* 1. Scroll-Triggered Smooth Reveal */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* 2. Animated Number Counter (Scroll-Triggered) */
export function CountUp({
  target,
  suffix = '',
  duration = 1600,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let startTime: number | null = null;
    let frameId = 0;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [started, target, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

/* 3. Dynamic Rotating Typewriter Headline */
const PHRASES = [
  'Unstoppable Confidence',
  'Zero Grammar Fear',
  'Interview Mastery',
  'Natural Fluency',
];

export function HeroTypewriter() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState(PHRASES[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = PHRASES[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && text === '') {
      setDeleting(false);
      setPhraseIdx((prev) => (prev + 1) % PHRASES.length);
    } else {
      timeout = setTimeout(
        () => {
          setText(
            deleting
              ? current.slice(0, text.length - 1)
              : current.slice(0, text.length + 1)
          );
        },
        deleting ? 38 : 65
      );
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIdx]);

  return (
    <span className="inline-block text-gold-gradient min-h-[1.2em]">
      {text}
      <span className="inline-block w-[3px] h-[0.9em] bg-[#f3d98b] ml-1.5 align-middle animate-pulse" />
    </span>
  );
}

/* 4. Infinite Luxury Gold Marquee Strip */
const MARQUEE_ITEMS = [
  '25+ Years Teaching Legacy',
  '15,000+ Confident Speakers',
  'Offline in Kakinada & Online Across India',
  'Telugu & Hindi Medium Support',
  'HR & Corporate Interview Mastery',
  'IELTS & Business Communication',
  'Instant Digital Study Kits',
  'Free 24/7 AI English Practice Coach',
];

export function MarqueeStrip() {
  return (
    <div className="w-full overflow-hidden border-y border-[#d4af37]/25 bg-gradient-to-r from-[#12100a] via-[#1a150b] to-[#12100a] py-3.5 select-none">
      <div className="animate-marquee">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 px-7 text-xs sm:text-sm font-semibold tracking-wide text-[#f3d98b] whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#d4af37] flex-shrink-0" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}