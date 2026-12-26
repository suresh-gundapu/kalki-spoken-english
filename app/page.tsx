'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VideoShowcase from '@/components/VideoShowcase';
import EnglishLevelTest from '@/components/EnglishLevelTest';
import {
  Reveal,
  CountUp,
  HeroTypewriter,
  MarqueeStrip,
} from '@/components/MotionEffects';
import Link from 'next/link';
import Image from 'next/image';
import {
  Award,
  Users,
  CheckCircle2,
  TrendingUp,
  MessageSquare,
  Briefcase,
  Star,
  Download,
  ArrowRight,
  Quote,
  Sparkles,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Globe,
  BookOpen,
  ShieldCheck,
} from 'lucide-react';
import { Fragment, useEffect, useState } from 'react';

// ========== 10 STUDY MATERIALS (KAL-KI BRANDING) ==========
const products = [
  {
    id: 10,
    title: 'SPOKEN ENGLISH BOOK WITH VIDEOS',
    price: '₹299',
    type: 'PDF E-Book (Premium)',
    isPopular: true,
    coverImage: (
      <svg width="100%" height="100%" viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gradEng" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#0F2027', stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: '#203A43', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#2C5364', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <rect width="300" height="340" fill="url(#gradEng)" rx="10" />
        <rect x="15" y="15" width="270" height="310" fill="none" stroke="rgba(212,175,55,0.4)" strokeWidth="1.5" rx="6" />
        <rect x="0" y="40" width="300" height="35" fill="#D4AF37" />
        <text x="150" y="62" fill="#09090b" textAnchor="middle" fontSize="14" fontWeight="bold" letterSpacing="1">
          THE ULTIMATE GUIDE
        </text>
        <text x="150" y="140" fill="white" textAnchor="middle" fontSize="26" fontWeight="900" fontFamily="serif">
          SPOKEN ENGLISH
        </text>
        <text x="150" y="180" fill="#F3D98B" textAnchor="middle" fontSize="20" fontWeight="bold" fontFamily="serif" letterSpacing="1">
          BOOK WITH VIDEOS
        </text>
        <text x="150" y="230" fill="rgba(255,255,255,0.85)" textAnchor="middle" fontSize="13">
          Grammar • Vocabulary • Communication
        </text>
        <line x1="90" y1="252" x2="210" y2="252" stroke="#D4AF37" strokeWidth="2" />
        <text x="150" y="308" fill="#F3D98B" textAnchor="middle" fontSize="14" fontWeight="bold">
          By Sitaram | KAL-KI
        </text>
      </svg>
    ),
  },
  {
    id: 1,
    title: '1000 Verb Forms & Sentences',
    price: '₹99',
    type: 'PDF E-Book',
    isPopular: false,
    coverImage: (
      <svg width="100%" height="100%" viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#004e92', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#000428', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <rect width="300" height="340" fill="url(#grad1)" rx="10" />
        <rect x="20" y="40" width="260" height="260" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
        <text x="150" y="30" fill="#F3D98B" textAnchor="middle" fontSize="11" fontWeight="bold" letterSpacing="1.5">
          KAL-KI SPOKEN ENGLISH
        </text>
        <text x="150" y="145" fill="white" textAnchor="middle" fontSize="60" fontWeight="900">
          1000
        </text>
        <text x="150" y="185" fill="#4facfe" textAnchor="middle" fontSize="26" fontWeight="bold">
          VERB FORMS
        </text>
        <text x="150" y="310" fill="white" textAnchor="middle" fontSize="14" fontWeight="bold">
          By Sitaram
        </text>
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Essential Vocabulary Booster',
    price: '₹129',
    type: 'PDF E-Book',
    isPopular: false,
    coverImage: (
      <svg width="100%" height="100%" viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gradVocab" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#f12711', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#f5af19', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <rect width="300" height="340" fill="url(#gradVocab)" rx="10" />
        <text x="150" y="30" fill="white" textAnchor="middle" fontSize="11" fontWeight="bold" letterSpacing="1.5">
          KAL-KI SPOKEN ENGLISH
        </text>
        <circle cx="150" cy="140" r="50" fill="white" opacity="0.2" />
        <text x="150" y="180" fill="white" textAnchor="middle" fontSize="36" fontWeight="900">
          VOCAB
        </text>
        <text x="150" y="220" fill="#18181b" textAnchor="middle" fontSize="24" fontWeight="bold">
          BOOSTER
        </text>
        <text x="150" y="310" fill="white" textAnchor="middle" fontSize="14" fontWeight="bold">
          By Sitaram
        </text>
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Intermediate Grammar',
    price: '₹149',
    type: 'PDF E-Book',
    isPopular: false,
    coverImage: (
      <svg width="100%" height="100%" viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gradInter" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#00c6ff', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#0072ff', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <rect width="300" height="340" fill="url(#gradInter)" rx="10" />
        <rect x="50" y="0" width="200" height="340" fill="rgba(255,255,255,0.1)" />
        <text x="150" y="30" fill="white" textAnchor="middle" fontSize="11" fontWeight="bold" letterSpacing="1.5">
          KAL-KI SPOKEN ENGLISH
        </text>
        <text x="150" y="140" fill="white" textAnchor="middle" fontSize="24" fontWeight="bold">
          ENGLISH
        </text>
        <text x="150" y="180" fill="white" textAnchor="middle" fontSize="32" fontWeight="900">
          GRAMMAR
        </text>
        <text x="150" y="220" fill="#ffd700" textAnchor="middle" fontSize="24" fontWeight="bold">
          INTERMEDIATE
        </text>
        <text x="150" y="310" fill="white" textAnchor="middle" fontSize="14" fontWeight="bold">
          By Sitaram
        </text>
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Advanced Grammar in Use',
    price: '₹149',
    type: 'PDF E-Book',
    isPopular: false,
    coverImage: (
      <svg width="100%" height="100%" viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gradAdv" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#11998e', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#38ef7d', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <rect width="300" height="340" fill="url(#gradAdv)" rx="10" />
        <text x="150" y="30" fill="white" textAnchor="middle" fontSize="11" fontWeight="bold" letterSpacing="1.5">
          KAL-KI SPOKEN ENGLISH
        </text>
        <text x="150" y="140" fill="white" textAnchor="middle" fontSize="36" fontWeight="900">
          English
        </text>
        <text x="150" y="180" fill="#09090b" textAnchor="middle" fontSize="36" fontWeight="900">
          Grammar
        </text>
        <text x="150" y="220" fill="white" textAnchor="middle" fontSize="36" fontWeight="900">
          in Use
        </text>
        <text x="150" y="310" fill="white" textAnchor="middle" fontSize="14" fontWeight="bold">
          By Sitaram
        </text>
      </svg>
    ),
  },
  {
    id: 5,
    title: 'IELTS Success 100% Kit',
    price: '₹499',
    type: 'ZIP Bundle (7GB)',
    isPopular: true,
    coverImage: (
      <svg width="100%" height="100%" viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gradIelts" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#8E0E00', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#1F1C18', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <rect width="300" height="340" fill="url(#gradIelts)" rx="10" />
        <text x="150" y="30" fill="#F3D98B" textAnchor="middle" fontSize="11" fontWeight="bold" letterSpacing="1.5">
          KAL-KI SPOKEN ENGLISH
        </text>
        <rect x="0" y="50" width="300" height="40" fill="#D4AF37" />
        <text x="150" y="75" fill="#09090b" textAnchor="middle" fontSize="16" fontWeight="bold">
          ★ PREMIUM KIT ★
        </text>
        <text x="150" y="155" fill="white" textAnchor="middle" fontSize="48" fontWeight="900">
          IELTS
        </text>
        <text x="150" y="195" fill="white" textAnchor="middle" fontSize="22" fontWeight="bold">
          SUCCESS FORMULA
        </text>
        <text x="150" y="310" fill="#F3D98B" textAnchor="middle" fontSize="14" fontWeight="bold">
          By Sitaram
        </text>
      </svg>
    ),
  },
  {
    id: 6,
    title: 'Tell Me About Yourself',
    price: '₹99',
    type: 'PDF E-Book',
    isPopular: false,
    coverImage: (
      <svg width="100%" height="100%" viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="340" fill="#3f3f46" rx="10" />
        <text x="150" y="30" fill="#F3D98B" textAnchor="middle" fontSize="11" fontWeight="bold" letterSpacing="1.5">
          KAL-KI SPOKEN ENGLISH
        </text>
        <path d="M100 100 L200 100 L150 180 Z" fill="#D4AF37" opacity="0.85" />
        <text x="150" y="80" fill="white" textAnchor="middle" fontSize="18" fontWeight="bold">
          THE GUIDE TO
        </text>
        <text x="150" y="230" fill="white" textAnchor="middle" fontSize="28" fontWeight="bold">
          TELL ME
        </text>
        <text x="150" y="265" fill="#F3D98B" textAnchor="middle" fontSize="22" fontWeight="bold">
          ABOUT YOURSELF
        </text>
        <text x="150" y="310" fill="white" textAnchor="middle" fontSize="14" fontWeight="bold">
          By Sitaram
        </text>
      </svg>
    ),
  },
  {
    id: 7,
    title: '64 Toughest Interview Qs',
    price: '₹129',
    type: 'PDF Guide',
    isPopular: true,
    coverImage: (
      <svg width="100%" height="100%" viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="340" fill="#18181b" rx="10" />
        <text x="150" y="30" fill="#00cec9" textAnchor="middle" fontSize="11" fontWeight="bold" letterSpacing="1.5">
          KAL-KI SPOKEN ENGLISH
        </text>
        <text x="150" y="125" fill="#00cec9" textAnchor="middle" fontSize="78" fontWeight="900">
          64
        </text>
        <text x="150" y="170" fill="white" textAnchor="middle" fontSize="22" fontWeight="bold">
          TOUGHEST
        </text>
        <text x="150" y="200" fill="white" textAnchor="middle" fontSize="22" fontWeight="bold">
          QUESTIONS
        </text>
        <text x="150" y="310" fill="#F3D98B" textAnchor="middle" fontSize="14" fontWeight="bold">
          By Sitaram
        </text>
      </svg>
    ),
  },
  {
    id: 8,
    title: 'Body Language Mastery',
    price: '₹89',
    type: 'PDF Guide',
    isPopular: false,
    coverImage: (
      <svg width="100%" height="100%" viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gradBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#6d28d9', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#2563eb', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <rect width="300" height="340" fill="url(#gradBody)" rx="10" />
        <text x="150" y="30" fill="#F3D98B" textAnchor="middle" fontSize="11" fontWeight="bold" letterSpacing="1.5">
          KAL-KI SPOKEN ENGLISH
        </text>
        <circle cx="150" cy="110" r="38" fill="none" stroke="white" strokeWidth="4" />
        <path d="M150 148 L150 218 M120 178 L180 178" stroke="white" strokeWidth="4" />
        <text x="150" y="260" fill="white" textAnchor="middle" fontSize="24" fontWeight="bold">
          BODY LANGUAGE
        </text>
        <text x="150" y="310" fill="white" textAnchor="middle" fontSize="14" fontWeight="bold">
          By Sitaram
        </text>
      </svg>
    ),
  },
  {
    id: 9,
    title: 'Vyaktitva Vikasam (Telugu)',
    price: '₹49',
    type: 'Telugu Book',
    isPopular: false,
    coverImage: (
      <svg width="100%" height="100%" viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="340" fill="#fff5d7" rx="10" />
        <text x="150" y="30" fill="#8b4513" textAnchor="middle" fontSize="11" fontWeight="bold" letterSpacing="1.5">
          KAL-KI SPOKEN ENGLISH
        </text>
        <text x="150" y="125" fill="#8b4513" textAnchor="middle" fontSize="34" fontFamily="serif" fontWeight="900">
          వ్యక్తిత్వ
        </text>
        <text x="150" y="175" fill="#8b4513" textAnchor="middle" fontSize="34" fontFamily="serif" fontWeight="900">
          వికాసం
        </text>
        <text x="150" y="245" fill="#555" textAnchor="middle" fontSize="16" fontFamily="serif">
          స్వామి వివేకానంద
        </text>
        <text x="150" y="310" fill="#8b4513" textAnchor="middle" fontSize="14" fontWeight="bold">
          By Sitaram
        </text>
      </svg>
    ),
  },
];

interface Review {
  name: string;
  rating: number;
  message: string;
  createdAt?: string;
}

const fallbackReviews: Review[] = [
  {
    name: 'Trinath',
    rating: 5,
    message:
      'Anyone can learn English very easily with and without grammar here. Sitaram Sir changed my confidence and lifestyle. Thank you sir!',
  },
  {
    name: 'Lakshmi Prasanna',
    rating: 5,
    message:
      'Practical speaking sessions and daily vocabulary practice helped me clear my job interview in the very first attempt.',
  },
  {
    name: 'Ramesh Kumar',
    rating: 5,
    message:
      'The best Spoken English mentor. Whether you are a beginner or working professional, his teaching method removes stage fear completely.',
  },
];

export default function Home() {
  const [reviews, setReviews] = useState<Review[]>(fallbackReviews);
  const [activeReview, setActiveReview] = useState(0);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40 });

  useEffect(() => {
    const fetchLatestReviews = async () => {
      try {
        const res = await fetch('/api/get-reviews?page=1');
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          setReviews(data.reviews);
        }
      } catch (error) {
        console.error('Using fallback reviews', error);
      }
    };
    fetchLatestReviews();
  }, []);

  useEffect(() => {
    if (reviews.length <= 1) return;
    const timer = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const prevReview = () =>
    setActiveReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  const nextReview = () =>
    setActiveReview((prev) => (prev + 1) % reviews.length);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />

      {/* === 1. INTERACTIVE SPOTLIGHT LUXURY HERO SECTION === */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden"
      >
        {/* Interactive Mouse-Following Gold Spotlight */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(650px circle at ${spotlight.x}% ${spotlight.y}%, rgba(212, 175, 55, 0.14), transparent 55%)`,
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[460px] bg-[#d4af37]/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/35 text-[#f3d98b] text-xs sm:text-sm font-medium shadow-[0_0_20px_rgba(212,175,55,0.12)]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Offline in Kakinada &amp; Online Across India (Telugu &amp; Hindi)</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-bold leading-[1.12] tracking-tight text-white">
                Speak English with <br />
                <HeroTypewriter />
              </h1>

              <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
                Welcome to <strong className="text-white">KAL-KI Spoken English</strong>. Learn
                practical, fluent English with <strong className="text-[#f3d98b]">K. Sitaram</strong>{' '}
                — backed by 25+ years of transforming beginners, job seekers, and corporate
                professionals into confident speakers.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href="/contact"
                  className="btn-gold px-7 py-3.5 rounded-full text-sm sm:text-base inline-flex items-center gap-2 shadow-xl"
                >
                  Book Free Demo Class <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="#level-test"
                  className="px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold bg-white/5 border border-[#d4af37]/40 text-[#f3d98b] hover:bg-[#d4af37]/15 hover:scale-[1.02] transition-all inline-flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" /> Free English Test
                </a>

                <Link
                  href="/materials"
                  className="px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold bg-white/5 border border-white/15 text-zinc-200 hover:border-[#d4af37]/40 hover:text-[#f3d98b] hover:scale-[1.02] transition-all inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" /> Study Materials
                </Link>
              </div>

              {/* Trust Strip */}
              <div className="flex flex-wrap items-center gap-6 pt-4 text-xs sm:text-sm text-zinc-400">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37]" /> 1-on-1 &amp; Small Batches
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37]" /> Practical Conversation Focus
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37]" /> Instant Digital Books
                </span>
              </div>
            </div>

            {/* Right Portrait Card with Floating Glass Badges */}
            <div className="lg:col-span-5 flex justify-center animate-fade-up">
              <div className="relative w-full max-w-lg group">
                {/* Ambient Golden Aura */}
                <div className="absolute -inset-2 bg-gradient-to-tr from-[#d4af37]/45 via-[#f3d98b]/20 to-transparent rounded-[28px] blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Floating Badge 1 (Top Right) */}
                <div className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#121217]/90 backdrop-blur-xl border border-[#d4af37]/40 shadow-2xl absolute -top-4 -right-4 z-20 animate-float-slow">
                  <div className="w-8 h-8 rounded-full bg-[#d4af37]/20 flex items-center justify-center">
                    <Star className="w-4 h-4 fill-[#d4af37] text-[#d4af37]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">4.9 / 5 Rating</div>
                    <div className="text-[10px] text-[#f3d98b]">15,000+ Alumni</div>
                  </div>
                </div>

                {/* Floating Badge 2 (Mid Left) */}
                <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#121217]/90 backdrop-blur-xl border border-emerald-500/35 shadow-2xl absolute top-1/2 -left-6 z-20 animate-float-delayed">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-semibold text-zinc-100">Telugu &amp; Hindi Friendly</span>
                </div>

                {/* Main Portrait Frame */}
                <div className="relative rounded-3xl overflow-hidden border border-[#d4af37]/40 bg-[#121217] shadow-2xl transition-transform duration-500 group-hover:scale-[1.015]">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src="/sitaram-sir.jpg"
                      alt="K. Sitaram - Founder of KAL-KI Spoken English"
                      fill
                      priority
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-6">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d4af37] text-[#09090b] text-xs font-bold mb-2 shadow-lg">
                      <Award className="w-3.5 h-3.5" /> 25+ Years Experience
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">K. Sitaram</h3>
                    <p className="text-xs sm:text-sm text-zinc-300">
                      Founder &amp; Lead Spoken English Trainer • Kakinada
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === 2. INFINITE LUXURY MARQUEE RIBBON === */}
      <MarqueeStrip />

      {/* === 3. ANIMATED COUNT-UP STATS SECTION === */}
      <section className="py-12 border-b border-white/5 bg-[#0d0d11]/80">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { target: 25, suffix: '+', label: 'Years of Excellence' },
              { target: 15000, suffix: '+', label: 'Students Trained' },
              { target: 100, suffix: '%', label: 'Practical Approach' },
              { target: 50, suffix: '+', label: 'Corporate Batches' },
            ].map((stat, i) => (
              <Reveal key={i} delay={i * 90}>
                <div className="luxury-card rounded-2xl p-6 text-center">
                  <div className="text-3xl sm:text-4xl font-extrabold text-gold-gradient mb-1">
                    <CountUp target={stat.target} suffix={stat.suffix} />
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 font-medium">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* === 4. ABOUT MENTOR SECTION === */}
      <section className="py-20 lg:py-24">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-5">
              <div className="luxury-card rounded-3xl p-8 relative overflow-hidden">
                <Quote className="w-12 h-12 text-[#d4af37]/30 mb-4" />
                <p className="text-lg italic text-zinc-200 leading-relaxed mb-6">
                  &ldquo;Language is not just about memorizing grammar rules; it is about
                  confidence and connection. My mission at KAL-KI Spoken English is to help you
                  break hesitation and speak fluently in every stage of life.&rdquo;
                </p>
                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#d4af37]/50">
                    <Image
                      src="/sitaram-sir.jpg"
                      alt="K. Sitaram"
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-white">K. Sitaram</div>
                    <div className="text-xs text-[#f3d98b]">Founder, KAL-KI Spoken English</div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
                About KAL-KI Spoken English
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                A New Standard in Spoken English &amp; Communication Mastery
              </h2>
              <p className="text-zinc-400 leading-relaxed">
                With over 25+ years of dedicated teaching experience,{' '}
                <strong className="text-white">K. Sitaram</strong> has trained thousands of
                students, job aspirants, employees, business owners, and homemakers. Our
                scientific, interactive teaching method focuses on real-life conversations, body
                language, voice tone, and eliminating the fear of public speaking.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  'Basic, Intermediate & Advanced English',
                  'Telugu & Hindi Medium Support',
                  'Corporate & Soft Skills Training',
                  'Offline (Jagannaickpur, Kakinada) & Online',
                ].map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-[#d4af37]/30 transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#d4af37] flex-shrink-0" />
                    <span className="text-sm text-zinc-200">{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <Link
                  href="/about"
                  className="btn-gold px-6 py-3 rounded-full text-sm inline-flex items-center gap-2"
                >
                  Read Full Story <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* === 5. FEATURED DEMO VIDEOS === */}
      <Reveal>
        <VideoShowcase />
      </Reveal>

      {/* === 6. FREE 2-MIN ENGLISH LEVEL TEST === */}
      <Reveal>
        <EnglishLevelTest />
      </Reveal>

      {/* === 7. PREMIUM STUDY MATERIALS SECTION === */}
      <section className="py-20 bg-[#09090b]">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
              Digital Library
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">
              Our Premium Study Materials
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base">
              Instant download E-Books, Video Guides &amp; Interview Kits crafted by Sitaram.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-7">
            {products.map((product, idx) => (
              <Fragment key={product.id}>
                {/* Placed squarely between the last two books on desktop (cols 2 & 3 of row 3) */}
                {idx === products.length - 1 && (
                  <Reveal
                    delay={140}
                    className="order-last lg:order-none sm:col-span-2 lg:col-span-2 h-full"
                  >
                    <Link
                      href="/materials"
                      className="luxury-card rounded-2xl p-8 sm:p-10 flex flex-col items-center justify-center text-center h-full relative overflow-hidden border border-[#d4af37]/40 bg-gradient-to-br from-[#1b170c] via-[#121217] to-[#09090b] hover:border-[#d4af37] hover:shadow-[0_0_35px_rgba(212,175,55,0.22)] transition-all group"
                    >
                      <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#d4af37]/15 blur-[70px] rounded-full pointer-events-none" />
                      <div className="w-14 h-14 rounded-2xl bg-[#d4af37]/15 border border-[#d4af37]/35 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                        <BookOpen className="w-7 h-7 text-[#f3d98b]" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37] mb-2">
                        Complete Digital Library
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-[#f3d98b] transition-colors mb-3">
                        Explore All 10 Study Materials
                      </h3>
                      <p className="text-sm text-zinc-400 max-w-md mb-6 leading-relaxed">
                        Instant PDF downloads, grammar guides, interview kits &amp; video lessons crafted by K. Sitaram.
                      </p>
                      <span className="btn-gold px-7 py-3 rounded-full text-sm sm:text-base inline-flex items-center gap-2 shadow-xl">
                        Explore All 10 Study Materials{' '}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </Link>
                  </Reveal>
                )}

                <Reveal delay={(idx % 4) * 70} className="h-full">
                  <Link
                    href="/materials"
                    className="luxury-card rounded-2xl overflow-hidden flex flex-col group relative h-full"
                  >
                    {product.isPopular && (
                      <div className="absolute top-3 right-3 z-20 bg-[#d4af37] text-[#09090b] text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                        <Award className="w-3.5 h-3.5" /> Best Seller
                      </div>
                    )}

                    <div className="p-6 pb-2 flex items-center justify-center bg-gradient-to-b from-white/[0.04] to-transparent">
                      <div className="w-full max-w-[192px] aspect-[300/340] transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-1">
                        {product.coverImage}
                      </div>
                    </div>

                    <div className="p-5 text-center flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-zinc-400">
                          {product.type}
                        </span>
                        <h3 className="text-base font-bold text-white mt-1 mb-2 group-hover:text-[#f3d98b] transition-colors">
                          {product.title}
                        </h3>
                      </div>
                      <div className="pt-2 flex items-center justify-between border-t border-white/10 mt-3">
                        <span className="text-xl font-extrabold text-gold-gradient">
                          {product.price}
                        </span>
                        <span className="text-xs font-semibold px-4 py-1.5 rounded-full bg-[#d4af37]/15 text-[#f3d98b] border border-[#d4af37]/30 group-hover:bg-[#d4af37] group-hover:text-[#09090b] transition-colors">
                          View &amp; Buy
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* === 8. SERVICES SECTION === */}
      <section className="py-20 bg-[#0d0d11]/90 border-y border-white/5">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
              Programs
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
              Courses Designed for Real Results
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: MessageSquare,
                title: 'Spoken English Mastery',
                desc: 'Speak fluently from Day 1 with interactive conversation drills, grammar clarity, and pronunciation coaching.',
              },
              {
                icon: Briefcase,
                title: 'Business Communication',
                desc: 'Master presentations, client calls, email etiquette, and executive speaking skills for career growth.',
              },
              {
                icon: TrendingUp,
                title: 'Interview Preparation',
                desc: 'Crack HR & technical interviews with mock sessions, body language training, and winning answer scripts.',
              },
            ].map((service, i) => {
              const Icon = service.icon;
              return (
                <Reveal key={i} delay={i * 100}>
                  <div className="luxury-card rounded-2xl p-8 space-y-4 h-full">
                    <div className="w-14 h-14 rounded-2xl bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center">
                      <Icon className="w-7 h-7 text-[#d4af37]" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{service.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{service.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* === 9. STUDENT REVIEWS CAROUSEL === */}
      <section className="py-20">
        <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-10">
            What Our Students Say
          </h2>

          <div className="luxury-card rounded-3xl p-8 sm:p-12 relative">
            <div className="flex justify-center gap-1 mb-5">
              {[...Array(reviews[activeReview]?.rating || 5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#d4af37] text-[#d4af37]" />
              ))}
            </div>

            <p className="text-lg sm:text-xl italic text-zinc-200 leading-relaxed mb-6">
              &ldquo;{reviews[activeReview]?.message}&rdquo;
            </p>

            <div className="font-bold text-[#f3d98b] text-base">
              — {reviews[activeReview]?.name}
            </div>

            {reviews.length > 1 && (
              <div className="flex items-center justify-center gap-4 mt-8">
                <button
                  onClick={prevReview}
                  aria-label="Previous Review"
                  className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#d4af37] text-zinc-300 hover:text-[#f3d98b] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex gap-2">
                  {reviews.slice(0, 6).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveReview(idx)}
                      aria-label={`Review ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeReview % 6 ? 'w-8 bg-[#d4af37]' : 'w-2 bg-zinc-700'
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={nextReview}
                  aria-label="Next Review"
                  className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#d4af37] text-zinc-300 hover:text-[#f3d98b] transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </Reveal>
      </section>

      {/* === 10. WHY CHOOSE KAL-KI === */}
      <section className="py-20 bg-[#0d0d11]/90 border-t border-white/5">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
              Why KAL-KI
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
              Why Students Trust Us
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Globe,
                title: 'Offline & Online Flexibility',
                desc: 'Join our classroom batches in Jagannaickpur, Kakinada or attend live interactive online sessions from anywhere.',
              },
              {
                icon: Users,
                title: 'Personal Attention',
                desc: 'Focused small batches so every single learner gets daily speaking time and direct mentor feedback.',
              },
              {
                icon: BookOpen,
                title: 'Proven Study Resources',
                desc: 'Structured books, 1000+ verb forms, interview guides, and video lessons designed for fast progress.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={idx} delay={idx * 100}>
                  <div className="luxury-card rounded-2xl p-7 text-center space-y-3 h-full">
                    <div className="w-12 h-12 mx-auto rounded-xl bg-[#d4af37]/15 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#d4af37]" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* === 11. FINAL CTA BANNER === */}
      <section className="py-20 px-4">
        <Reveal>
          <div className="max-w-5xl mx-auto rounded-3xl p-10 sm:p-14 text-center relative overflow-hidden border border-[#d4af37]/40 bg-gradient-to-br from-[#1b170c] via-[#121217] to-[#09090b] shadow-2xl">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#d4af37]/20 blur-[90px] rounded-full pointer-events-none" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Transform Your English?
            </h2>
            <p className="text-zinc-300 max-w-xl mx-auto mb-8 text-sm sm:text-base">
              Book your Free Demo Class with Sitaram today and experience a smarter, fear-free way
              to speak fluent English.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="btn-gold px-8 py-3.5 rounded-full text-sm sm:text-base shadow-xl"
              >
                Schedule Free Demo Class
              </Link>
              <a
                href="https://wa.me/919866742792?text=Hello%20Sitaram%20Sir%2C%20I%20want%20to%20join%20KAL-KI%20Spoken%20English."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-full text-sm sm:text-base font-semibold bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30 transition-colors inline-flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" /> WhatsApp: 98667 42792
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}