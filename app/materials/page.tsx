'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Script from 'next/script';
import { useState } from 'react';
import { Download, Check, Award, ShieldCheck, Sparkles } from 'lucide-react';
import Swal from 'sweetalert2';

const products = [
  {
    id: 10,
    title: 'SPOKEN ENGLISH BOOK WITH VIDEOS',
    description:
      'A comprehensive guide covering grammar, vocabulary, communication, and advanced usage. The ultimate resource for mastering English.',
    price: '₹299',
    rawPrice: 299,
    type: 'PDF E-Book (Premium)',
    features: [
      'Complete Grammar Rules',
      'Advanced Vocabulary',
      'Communication Strategies',
      'Practice Exercises',
    ],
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
    description:
      'Complete list of 1000+ verb forms with Telugu meanings. Essential for framing correct sentences.',
    price: '₹99',
    rawPrice: 99,
    type: 'PDF E-Book',
    features: ['Telugu Meanings', 'V1 V2 V3 Forms', 'Daily Usage Examples'],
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
        <text x="150" y="140" fill="white" textAnchor="middle" fontSize="60" fontWeight="900">
          1000
        </text>
        <text x="150" y="180" fill="#4facfe" textAnchor="middle" fontSize="26" fontWeight="bold">
          VERB FORMS
        </text>
        <text x="150" y="210" fill="white" textAnchor="middle" fontSize="16">
          &amp; Sentences
        </text>
        <text x="150" y="310" fill="white" textAnchor="middle" fontSize="14" fontWeight="bold">
          By Sitaram
        </text>
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Easy Essential Vocabulary',
    description:
      'Boost your word power with this carefully curated list of 3000+ essential English words.',
    price: '₹129',
    rawPrice: 129,
    type: 'PDF E-Book',
    features: ['Daily Vocabulary', 'Synonyms & Antonyms', 'Easy to Remember'],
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
    description:
      'English Grammar in Use (Intermediate). Perfect for bridging the gap between basic and advanced English.',
    price: '₹149',
    rawPrice: 149,
    type: 'PDF E-Book',
    features: ['Intermediate Level', 'Clear Explanations', 'Practice Exercises'],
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
    description:
      'Master complex grammar rules. A self-study reference and practice book for advanced learners.',
    price: '₹149',
    rawPrice: 149,
    type: 'PDF E-Book',
    features: ['Advanced Concepts', 'Practice Exercises', 'Self-study Guide'],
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
    description:
      'Complete IELTS preparation kit. Includes 7GB of Audio, Video, and comprehensive Speaking Modules.',
    price: '₹499',
    rawPrice: 499,
    type: 'ZIP Bundle (7GB)',
    features: ['7GB Content', 'Audio & Video', 'Band 9.0 Tips'],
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
    description:
      'The ultimate guide to answering the #1 interview question with confidence. Includes script templates.',
    price: '₹99',
    rawPrice: 99,
    type: 'PDF E-Book',
    features: ['Script Templates', 'Mistakes to Avoid', 'First Impressions'],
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
    description:
      'Expert answers to the 64 most difficult interview questions. Prepared by HR professionals.',
    price: '₹129',
    rawPrice: 129,
    type: 'PDF Guide',
    features: ['HR Secrets', 'Winning Answers', 'Crack Any Interview'],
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
    description:
      'Learn proven body language tips to project confidence and ace your interviews.',
    price: '₹89',
    rawPrice: 89,
    type: 'PDF Guide',
    features: ['Non-verbal Skills', 'Interview Posture', 'Confidence Hacks'],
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
    title: 'Vyaktitva Vikasam (Personality Development)',
    description:
      'Personality Development by Swami Vivekananda (Telugu). Build character, confidence, and leadership.',
    price: '₹49',
    rawPrice: 49,
    type: 'Telugu Book',
    features: ['Pure Telugu', 'Self Confidence', 'Life Lessons'],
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

export default function MaterialsPage() {
  const [loadingId, setLoadingId] = useState<number | null>(null);

  const handlePayment = async (product: (typeof products)[number]) => {
    setLoadingId(product.id);

    try {
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: product.rawPrice }),
      });

      if (!res.ok) throw new Error('Server Error');
      const order = await res.json();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: 'INR',
        name: 'KAL-KI Spoken English',
        description: `Download: ${product.title}`,
        order_id: order.id,
        handler: async function (response: any) {
          const verifyRes = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              product_id: product.id,
              user_details: { status: 'Guest User' },
            }),
          });

          const verifyData = await verifyRes.json();

          if (verifyData.success) {
            Swal.fire({
              title: 'Payment Successful! 🎉',
              html: `
                <div style="text-align: left;">
                  <p>Your payment is verified.</p>
                  <div style="background: #18181b; color: #f4f4f5; padding: 15px; border-radius: 8px; border-left: 4px solid #d4af37;">
                    <h5 style="color: #f3d98b; font-weight: bold; margin-bottom: 8px;">⚠️ Important:</h5>
                    <p style="font-size: 14px; margin-bottom: 5px;">File opens in Google Drive.</p>
                    <p style="font-size: 14px; font-weight: 500;">
                      👉 Click the <b>Download Icon</b> at the top right.
                    </p>
                  </div>
                </div>
              `,
              icon: 'success',
              confirmButtonText: 'Open File Now 📂',
              confirmButtonColor: '#d4af37',
              allowOutsideClick: false,
            }).then((result) => {
              if (result.isConfirmed) {
                window.open(verifyData.downloadLink, '_blank');
              }
            });
          } else {
            Swal.fire({
              title: 'Failed!',
              text: 'Payment Verification Failed.',
              icon: 'error',
              confirmButtonColor: '#dc2626',
            });
          }
          setLoadingId(null);
        },
        prefill: { name: '', email: '', contact: '' },
        theme: { color: '#d4af37' },
        modal: {
          ondismiss: function () {
            setLoadingId(null);
          },
        },
      };

      const paymentObject = new (window as any).Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: 'Error!',
        text: 'Could not create order. Please check your internet connection.',
        icon: 'error',
        confirmButtonColor: '#dc2626',
      });
      setLoadingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-12 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#d4af37]/12 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-3xl mx-auto relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#f3d98b] text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-[#d4af37]" />
            <span>10 Premium Study Resources Available</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white">
            Premium <span className="text-gold-gradient">Study Materials</span>
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto">
            Instant digital access to expert-curated E-Books, Video Courses, and Interview Kits
            by Sitaram. Pay securely via UPI / Card and download immediately.
          </p>
          <div className="inline-flex items-center gap-2 text-xs text-emerald-400 pt-1">
            <ShieldCheck className="w-4 h-4" /> 100% Secure Razorpay Checkout • Instant Access
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="luxury-card rounded-3xl overflow-hidden flex flex-col relative"
            >
              {product.isPopular && (
                <div className="absolute top-4 right-4 z-20 bg-[#d4af37] text-[#09090b] text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                  <Award className="w-3.5 h-3.5" /> Best Seller
                </div>
              )}

              <div className="p-6 pb-3 flex items-center justify-center bg-gradient-to-b from-white/[0.04] to-transparent">
                <div className="w-52 h-64">{product.coverImage}</div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                      {product.type}
                    </span>
                    <span className="text-2xl font-extrabold text-gold-gradient">
                      {product.price}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{product.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                    {product.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-5">
                  <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
                    {product.features.slice(0, 3).map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handlePayment(product)}
                    disabled={loadingId === product.id}
                    className="btn-gold w-full py-3 rounded-full text-sm flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {loadingId === product.id ? (
                      'Processing Payment...'
                    ) : (
                      <>
                        <Download className="w-4 h-4" /> Buy &amp; Download ({product.price})
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}