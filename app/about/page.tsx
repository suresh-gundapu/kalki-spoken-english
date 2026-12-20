'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  Award,
  ShieldCheck,
  Languages,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';

export default function AboutPage() {
  const [lang, setLang] = useState<'en' | 'te' | 'hi'>('en');

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />

      {/* === 1. HERO / INTRO SECTION === */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-[#d4af37]/12 blur-[130px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-1 bg-gradient-to-tr from-[#d4af37]/40 via-[#f3d98b]/15 to-transparent rounded-3xl blur-md" />
              <div className="relative rounded-3xl overflow-hidden border border-[#d4af37]/30 bg-[#121217] shadow-2xl">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src="/sitaram-sir.jpg"
                    alt="K Sitaram - KAL-KI Spoken English"
                    fill
                    priority
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d4af37] text-[#09090b] text-xs font-bold mb-2">
                    <Award className="w-3.5 h-3.5" /> 25+ Years Experience
                  </span>
                  <h2 className="text-2xl font-bold text-white">K. Sitaram</h2>
                  <p className="text-xs sm:text-sm text-zinc-300">
                    Spoken English Educator &amp; Corporate Trainer • Kakinada
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Intro Copy */}
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
              About KAL-KI Spoken English
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
              Meet Your Mentor: <span className="text-gold-gradient">K. Sitaram</span>
            </h1>
            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
              My name is <strong className="text-white">Sitaram</strong>, an English educator
              specializing in Spoken English, Business Communication, Soft Skills, Interview
              Handling, and Corporate Training. Over the years, I have helped students, employees,
              business owners, and homemakers overcome stage fear and speak fluent English with
              confidence.
            </p>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              My teaching philosophy focuses on interactive, student-centred learning, practical
              conversation, real-world vocabulary, body language, tonality, and gestures. Using
              simple, scientific methods, I train learners from{' '}
              <strong className="text-[#f3d98b]">Telugu to English</strong> and{' '}
              <strong className="text-[#f3d98b]">Hindi to English</strong> — both offline in
              Jagannaickpur, Kakinada and online worldwide.
            </p>

            <div className="flex flex-wrap gap-4 pt-3">
              <Link
                href="/contact"
                className="btn-gold px-7 py-3.5 rounded-full text-sm inline-flex items-center gap-2 shadow-xl"
              >
                Book Your Free Demo <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/919866742792?text=Hello%20Sitaram%20Sir%2C%20I%20would%20like%20to%20book%20a%20demo%20class."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full text-sm font-semibold bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/25 transition-all inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Sir
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* === 2. QUALIFICATIONS & APPROACH === */}
      <section className="py-16 bg-[#0d0d11] border-y border-white/5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
              Credentials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
              Qualifications &amp; Teaching Approach
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              'Extensive proven track record as a Spoken English Faculty & Corporate Trainer across diverse sectors.',
              'Home, Institute & Online tutor for Basic, Intermediate, and Advanced Grammar, Business Communication, Soft Skills & Interview Handling.',
              'Specialised coaching for students (middle school to PG), corporate employees, business professionals, and homemakers.',
              'Holistic personality development covering body language, voice tonality, gestures, presentation skills & customer service.',
              'Simple, scientific, strategy-based methods designed to make even complete beginners speak fluently.',
              'Dedicated bilingual training from Telugu to English and Hindi to English with a 100% result-oriented focus.',
            ].map((item, idx) => (
              <div
                key={idx}
                className="luxury-card rounded-2xl p-5 flex items-start gap-3.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-zinc-300 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === 3. 100% SATISFACTION GUARANTEE === */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto rounded-3xl p-8 sm:p-12 text-center border border-[#d4af37]/40 bg-gradient-to-br from-[#1b170c] via-[#121217] to-[#09090b] shadow-2xl">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center mb-5">
            <ShieldCheck className="w-7 h-7 text-[#d4af37]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            100% Satisfaction &amp; Fee Refund Guarantee
          </h2>
          <p className="text-zinc-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            To demonstrate complete confidence in our teaching quality: if you are not satisfied
            with even a single class, your fee will be{' '}
            <strong className="text-[#f3d98b]">100% refunded</strong>.
          </p>
        </div>
      </section>

      {/* === 4. DETAILED BIO IN ENGLISH, TELUGU & HINDI === */}
      <section className="py-16 bg-[#0d0d11] border-t border-white/5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37] mb-2">
              <Languages className="w-4 h-4" /> Read in Your Language
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-white">
              Detailed Teaching Profile
            </h2>
          </div>

          {/* Language Switcher Tabs */}
          <div className="flex justify-center gap-3 mb-8 flex-wrap">
            {[
              { id: 'en', label: 'English' },
              { id: 'te', label: 'తెలుగు (Telugu)' },
              { id: 'hi', label: 'हिन्दी (Hindi)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setLang(tab.id as 'en' | 'te' | 'hi')}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  lang === tab.id
                    ? 'btn-gold shadow-lg'
                    : 'bg-white/5 text-zinc-300 border border-white/10 hover:border-[#d4af37]/40 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="luxury-card rounded-3xl p-6 sm:p-10 text-zinc-300 text-sm sm:text-base leading-8 space-y-5">
            {lang === 'en' && (
              <>
                <h3 className="text-xl font-bold text-[#f3d98b]">
                  Teaching Experience in Detail — Spoken English Classes
                </h3>
                <p>
                  Good morning/afternoon, everyone. Thank you for the opportunity to introduce
                  myself. My name is <strong>Sitaram</strong>, and I am an English educator with
                  extensive experience in Spoken English and communication skills. I have helped
                  learners overcome their fear of public speaking and achieve fluency. My teaching
                  philosophy focuses on interactive, student-centred learning, practical
                  conversation, and interactive real-world vocabulary. I am a home/institute tutor
                  for English (Basic, Intermediate, and Advanced Grammar), Business Communication,
                  Soft Skills, Interview Handling, and a corporate trainer for students, employees,
                  businessmen and women, and homemakers/housewives.
                </p>
                <p>
                  Besides helping you attain fluency and confidence in spoken English, you will
                  also be trained to improve your body language, tonality, and gestures. This will
                  help you enhance your personality, exude confidence, and move one step closer to
                  your dream job. Employed corporate professionals can look forward to learning
                  presentation techniques, public speaking, customer service, and soft skills. I
                  can teach any learner—even complete beginners—using very simple scientific
                  methods, and help improve their fluency online as well.
                </p>
                <p>
                  I possess strong presentation skills, a proven ability to deliver large-scale
                  training, and a track record of mentoring students from middle school through
                  high school, college, and postgraduate levels. Instruction-, preparation-, and
                  strategy-based training is provided for every batch.
                </p>
                <p>
                  <strong>Guarantee:</strong> If you are not satisfied with even one class, your
                  fee will be refunded. I can teach from Telugu to English and from Hindi to
                  English with a 100% guarantee.
                </p>
                <p className="text-[#f3d98b] font-semibold">Sincerely, K. Sitaram</p>
              </>
            )}

            {lang === 'te' && (
              <>
                <h3 className="text-xl font-bold text-[#f3d98b]">
                  ఇంగ్లీష్ శిక్షణ అనుభవం – వివరంగా (Spoken English Classes)
                </h3>
                <p>
                  శుభోదయం/శుభ మధ్యాహ్నం అందరికీ. నాకు పరిచయం చేసుకునే అవకాశం ఇచ్చినందుకు ధన్యవాదాలు.
                  నా పేరు <strong>సీతారాం</strong>. నేను అనేక మంది విద్యార్థులకు పబ్లిక్ స్పీకింగ్ పై భయాన్ని
                  అధిగమించడంలో మరియు ఇంగ్లీష్ లో ప్రవాహంగా మాట్లాడడంలో సహాయపడ్డాను. నా బోధన విధానం
                  ఇంటరాక్టివ్, విద్యార్థి-కేంద్రీకృతమైనది, ప్రాక్టికల్ సంభాషణ మరియు వాస్తవ జీవితంలో
                  ఉపయోగపడే పదజాలం మీద ఆధారపడి ఉంటుంది.
                </p>
                <p>
                  నేను ఇంగ్లీష్ – బేసిక్, ఇంటర్మీడియట్, అడ్వాన్స్డ్ గ్రామర్, బిజినెస్ కమ్యూనికేషన్, సాఫ్ట్
                  స్కిల్స్, ఇంటర్వ్యూ శిక్షణలు హోం/ఇన్‌స్టిట్యూట్ మరియు ఆన్‌లైన్ ద్వారా ఇస్తున్నాను.
                  విద్యార్థులు, ఉద్యోగులు, వ్యాపారస్తులు, గృహిణులకు కార్పొరేట్ ట్రైనర్‌గా విశేష అనుభవం ఉంది.
                </p>
                <p>
                  మీరు స్పోకెన్ ఇంగ్లీష్ లో ప్రవాహంగా మాట్లాడడమే కాకుండా, మీ బాడీ లాంగ్వేజ్, టోన్, జెష్చర్స్
                  ను మెరుగుపరచడానికి కూడా శిక్షణ ఇస్తాను. ఉద్యోగంలో ఉన్నవారు ప్రెజెంటేషన్ టెక్నిక్స్, పబ్లిక్
                  స్పీకింగ్, కస్టమర్ సర్వీస్, సాఫ్ట్ స్కిల్స్ నేర్చుకోవచ్చు. చదువుకోని మహిళలు లేదా ఎవరికైనా
                  చాలా సులభమైన శాస్త్రీయ పద్ధతులతో నేర్పగలను.
                </p>
                <p>
                  <strong>సంతృప్తి హామీ:</strong> ఒక క్లాస్ కూడా నచ్చకపోతే, మీ ఫీజు తిరిగి ఇవ్వబడుతుంది.
                  ఇన్‌స్ట్రక్షన్, ప్రిపరేషన్, స్ట్రాటజీ బేస్డ్ శిక్షణ ఇవ్వబడుతుంది. నేను తెలుగు నుండి ఇంగ్లీష్
                  మరియు హిందీ నుండి ఇంగ్లీష్ కి 100% గ్యారంటీతో నేర్పగలను.
                </p>
                <p className="text-[#f3d98b] font-semibold">మీ సీతారాం (K. Sitaram)</p>
              </>
            )}

            {lang === 'hi' && (
              <>
                <h3 className="text-xl font-bold text-[#f3d98b]">
                  स्पोकन इंग्लिश कक्षाओं में शिक्षण अनुभव का विस्तृत वर्णन
                </h3>
                <p>
                  सुप्रभात/नमस्कार, सभी को। मुझे अपना परिचय देने का अवसर देने के लिए धन्यवाद। मेरा नाम{' '}
                  <strong>सीताराम</strong> है, और मैं स्पोकन इंग्लिश और कम्युनिकेशन स्किल्स का एक अनुभवी
                  अंग्रेज़ी शिक्षक हूँ। मैंने विद्यार्थियों को सार्वजनिक बोलने के डर को दूर करने और असाधारण
                  प्रवाह हासिल करने के लिए सक्षम बनाया है। मेरी शिक्षण पद्धति इंटरएक्टिव, विद्यार्थी-केंद्रित
                  अधिगम, व्यावहारिक बातचीत और वास्तविक जीवन की शब्दावली के प्रयोग पर केंद्रित है।
                </p>
                <p>
                  मैं घर, संस्थान और ऑनलाइन माध्यम से अंग्रेज़ी (मूल, मध्यम और उच्च स्तरीय व्याकरण),
                  बिजनेस कम्युनिकेशन, सॉफ्ट स्किल्स और इंटरव्यू की तैयारी के लिए ट्यूटर हूँ। साथ ही, मैं छात्रों,
                  कर्मचारियों, व्यवसायियों और गृहिणियों के लिए कॉर्पोरेट ट्रेनर हूँ।
                </p>
                <p>
                  स्पोकन इंग्लिश में प्रवाह और आत्मविश्वास दिलाने के अलावा, मेरा प्रशिक्षण बॉडी लैंग्वेज,
                  आवाज़ की टोन और प्रभावी इशारों को सुधारने की तकनीकों को भी शामिल करता है। कॉर्पोरेट
                  कर्मचारियों के लिए प्रेजेंटेशन तकनीक, पब्लिक स्पीकिंग, कस्टमर सर्विस एक्सीलेंस और व्यापक
                  सॉफ्ट स्किल्स पर विशेष मॉड्यूल उपलब्ध हैं।
                </p>
                <p>
                  <strong>संतुष्टि की गारंटी:</strong> अगर आपको किसी भी कक्षा से संतुष्टि नहीं मिलती, तो
                  आपकी फीस वापस कर दी जाएगी। मैं तेलुगु से अंग्रेज़ी और हिंदी से अंग्रेज़ी दोनों 100% सुधार
                  की गारंटी के साथ सिखाता हूँ।
                </p>
                <p className="text-[#f3d98b] font-semibold">सादर, के. सीताराम</p>
              </>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}