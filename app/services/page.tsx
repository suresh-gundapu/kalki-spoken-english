import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import {
  MessageCircle,
  Briefcase,
  Target,
  Users,
  TrendingUp,
  Award,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export const metadata = {
  title: 'Courses & Services',
  description:
    'Explore Spoken English, Business Communication, Interview Preparation, Corporate Training, Soft Skills & Public Speaking courses at KAL-KI Spoken English, Kakinada & Online.',
};

const services = [
  {
    icon: MessageCircle,
    title: 'Spoken English Mastery',
    tag: 'Basic • Intermediate • Advanced',
    desc: 'Master everyday conversational English from scratch with practical drills, simple scientific grammar methods, and Telugu/Hindi medium support.',
    points: ['Daily Speaking Practice', 'Real-World Vocabulary', 'Stage Fear Removal'],
  },
  {
    icon: Briefcase,
    title: 'Business Communication',
    tag: 'For Professionals',
    desc: 'Upgrade your workplace communication with crisp email writing, meeting etiquette, client interaction, and persuasive presentation skills.',
    points: ['Presentation Techniques', 'Client Call Fluency', 'Executive Etiquette'],
  },
  {
    icon: Target,
    title: 'Interview Preparation',
    tag: 'Job Seekers & Freshers',
    desc: 'Get 100% job-ready with winning scripts for HR questions, mock interviews, self-introduction mastery, and confidence-building feedback.',
    points: ['64+ Tough HR Q&A', 'Mock Interview Rounds', 'Tell Me About Yourself'],
  },
  {
    icon: Users,
    title: 'Corporate Training',
    tag: 'Teams & Organizations',
    desc: 'Customized large-scale communication, customer service excellence, and leadership workshops tailored for corporate teams.',
    points: ['Customer Service Skills', 'Team Communication', 'Result-Driven Modules'],
  },
  {
    icon: TrendingUp,
    title: 'Soft Skills & Personality',
    tag: 'Career Accelerator',
    desc: 'Develop commanding body language, voice tonality, positive gestures, and interpersonal skills that make you stand out anywhere.',
    points: ['Body Language & Posture', 'Voice Tonality', 'Confidence Building'],
  },
  {
    icon: Award,
    title: 'Public Speaking',
    tag: 'All Age Groups',
    desc: 'Transform hesitation into stage command. Ideal for school/college students, entrepreneurs, and professionals addressing audiences.',
    points: ['Speech Structuring', 'Audience Engagement', 'Live Practice Sessions'],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-16 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[650px] h-[300px] bg-[#d4af37]/12 blur-[130px] rounded-full pointer-events-none" />
        <div className="max-w-3xl mx-auto relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#f3d98b] text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-[#d4af37]" />
            <span>Offline in Jagannaickpur, Kakinada &amp; Online Batches</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white">
            Our <span className="text-gold-gradient">Training Programs</span>
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base">
            Comprehensive Spoken English and communication solutions crafted by K. Sitaram for
            students, job aspirants, corporate employees, and homemakers.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className="luxury-card rounded-3xl p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center">
                      <Icon className="w-7 h-7 text-[#d4af37]" />
                    </div>
                    <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#f3d98b]">
                      {service.tag}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-white">{service.title}</h2>
                  <p className="text-sm text-zinc-400 leading-relaxed">{service.desc}</p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-4">
                  <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
                    {service.points.map((pt, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f3d98b] hover:text-white transition-colors"
                  >
                    Enquire Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 px-4">
        <div className="max-w-4xl mx-auto rounded-3xl p-10 text-center border border-[#d4af37]/35 bg-gradient-to-br from-[#1b170c] via-[#121217] to-[#09090b]">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Not Sure Which Program Fits You?
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mb-6">
            Attend a FREE Demo Class with Sitaram Sir and get a personalized roadmap for your
            English goals.
          </p>
          <Link
            href="/contact"
            className="btn-gold px-8 py-3.5 rounded-full text-sm inline-flex items-center gap-2"
          >
            Book Free Demo Class <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}