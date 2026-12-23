'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  MessageCircle,
  Trophy,
  BookOpen,
} from 'lucide-react';

interface Question {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
}

const questions: Question[] = [
  {
    id: 1,
    topic: 'Tenses',
    question: 'Choose the correct sentence:',
    options: [
      'She go to office every day.',
      'She goes to office every day.',
      'She going to office every day.',
      'She is go to office every day.',
    ],
    correctIndex: 1,
  },
  {
    id: 2,
    topic: 'Past Form',
    question: 'Yesterday, I ___ my friend at the railway station.',
    options: ['meet', 'meeting', 'met', 'have meet'],
    correctIndex: 2,
  },
  {
    id: 3,
    topic: 'Prepositions',
    question: 'The interview is scheduled ___ Monday morning.',
    options: ['in', 'on', 'at', 'by'],
    correctIndex: 1,
  },
  {
    id: 4,
    topic: 'Daily Usage',
    question: 'Which phrase sounds most polite in a meeting?',
    options: [
      'Repeat that again.',
      'What did you say?',
      'Could you please repeat that?',
      'Say it one more time.',
    ],
    correctIndex: 2,
  },
  {
    id: 5,
    topic: 'Grammar',
    question: 'If it rains tomorrow, we ___ the trip.',
    options: ['will cancel', 'would cancelled', 'cancelled', 'are cancel'],
    correctIndex: 0,
  },
  {
    id: 6,
    topic: 'Vocabulary',
    question: 'Choose the best word: "She delivered a ___ presentation."',
    options: ['confidently', 'confidence', 'confident', 'confide'],
    correctIndex: 2,
  },
];

interface ResultInfo {
  level: string;
  badgeColor: string;
  summary: string;
  recommendedProgram: string;
  recommendedBook: string;
}

function getResult(score: number): ResultInfo {
  if (score <= 2) {
    return {
      level: 'Beginner (Foundation Stage)',
      badgeColor: 'text-amber-300 border-amber-400/40 bg-amber-500/15',
      summary:
        'You have a great starting base! With daily speaking drills and simple Telugu/Hindi-to-English methods, you can build fluency quickly.',
      recommendedProgram: 'Spoken English Foundation Batch (Telugu / Hindi Medium)',
      recommendedBook: '1000 Verb Forms & Sentences (₹99)',
    };
  }
  if (score <= 4) {
    return {
      level: 'Intermediate (Growing Speaker)',
      badgeColor: 'text-[#f3d98b] border-[#d4af37]/40 bg-[#d4af37]/15',
      summary:
        'Good grip on everyday English! Focus on tense accuracy, natural vocabulary, and eliminating hesitation during conversations.',
      recommendedProgram: 'Intermediate Fluency & Practical Speaking Batch',
      recommendedBook: 'Spoken English Book with Videos (₹299)',
    };
  }
  return {
    level: 'Advanced (Confident Communicator)',
    badgeColor: 'text-emerald-300 border-emerald-400/40 bg-emerald-500/15',
    summary:
      'Impressive score! Polish your executive presence, voice tonality, and high-impact answers to stand out in interviews and workplaces.',
    recommendedProgram: 'Business Communication & Interview Mastery',
    recommendedBook: '64 Toughest Interview Qs (₹129)',
  };
}

export default function EnglishLevelTest() {
  const [step, setStep] = useState<'quiz' | 'lead' | 'result'>('quiz');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [studentName, setStudentName] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [preferredMode, setPreferredMode] = useState('Online (Telugu Medium)');

  const currentQuestion = questions[currentIdx];

  const handleSelectOption = (optionIndex: number) => {
    const nextAnswers = [...answers];
    nextAnswers[currentIdx] = optionIndex;
    setAnswers(nextAnswers);

    if (currentIdx < questions.length - 1) {
      setTimeout(() => setCurrentIdx((prev) => prev + 1), 180);
    } else {
      setTimeout(() => setStep('lead'), 220);
    }
  };

  const score = answers.reduce((total, ans, idx) => {
    return total + (ans === questions[idx].correctIndex ? 1 : 0);
  }, 0);

  const result = getResult(score);

  const handleRevealResult = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!studentName.trim() || !studentPhone.trim()) return;
    setStep('result');
  };

  const handleReset = () => {
    setStep('quiz');
    setCurrentIdx(0);
    setAnswers([]);
    setStudentName('');
    setStudentPhone('');
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Sitaram Sir! I completed the Free English Level Test on KAL-KI Spoken English.\n\n` +
      `Name: ${studentName}\n` +
      `Phone: ${studentPhone}\n` +
      `Score: ${score}/${questions.length}\n` +
      `Level: ${result.level}\n` +
      `Preferred Batch: ${preferredMode}\n\n` +
      `Please guide me for a Free Demo Class!`
  );

  return (
    <section
      id="level-test"
      className="py-20 bg-[#0d0d11] border-y border-white/5 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#f3d98b] text-xs font-semibold mb-3">
            <Sparkles className="w-4 h-4 text-[#d4af37]" />
            <span>Free 2-Minute Assessment</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Check Your <span className="text-gold-gradient">English Level</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2">
            Answer 6 quick questions and get a personalized learning roadmap from Sitaram Sir.
          </p>
        </div>

        <div className="luxury-card rounded-3xl p-6 sm:p-10">
          {/* === QUIZ STEP === */}
          {step === 'quiz' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="font-semibold text-[#f3d98b] uppercase tracking-wider">
                  Topic: {currentQuestion.topic}
                </span>
                <span>
                  Question {currentIdx + 1} of {questions.length}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#d4af37] to-[#f3d98b] transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
                />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug pt-2">
                {currentQuestion.question}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentQuestion.options.map((opt, idx) => {
                  const selected = answers[currentIdx] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      className={`text-left px-5 py-4 rounded-2xl border text-sm font-medium transition-all ${
                        selected
                          ? 'border-[#d4af37] bg-[#d4af37]/20 text-white'
                          : 'border-white/10 bg-[#09090b] text-zinc-200 hover:border-[#d4af37]/50 hover:bg-white/5'
                      }`}
                    >
                      <span className="text-[#d4af37] font-bold mr-2">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* === LEAD CAPTURE STEP === */}
          {step === 'lead' && (
            <form onSubmit={handleRevealResult} className="space-y-5">
              <div className="text-center space-y-2 mb-4">
                <CheckCircle2 className="w-12 h-12 text-[#d4af37] mx-auto" />
                <h3 className="text-2xl font-bold text-white">Your Score Is Ready!</h3>
                <p className="text-sm text-zinc-400">
                  Enter your details below to view your level, study plan, and free demo invite.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl bg-[#09090b] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={studentPhone}
                    onChange={(e) => setStudentPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full px-4 py-3 rounded-xl bg-[#09090b] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Preferred Learning Mode
                </label>
                <select
                  value={preferredMode}
                  onChange={(e) => setPreferredMode(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#09090b] border border-white/10 text-white focus:outline-none focus:border-[#d4af37] text-sm"
                >
                  <option value="Offline (Kakinada)">Offline Batch (Jagannaickpur, Kakinada)</option>
                  <option value="Online (Telugu Medium)">Online Batch (Telugu to English)</option>
                  <option value="Online (Hindi Medium)">Online Batch (Hindi to English)</option>
                </select>
              </div>

              <button
                type="submit"
                className="btn-gold w-full py-3.5 rounded-full text-sm inline-flex items-center justify-center gap-2"
              >
                Reveal My English Level <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* === RESULT STEP === */}
          {step === 'result' && (
            <div className="space-y-6 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center">
                <Trophy className="w-8 h-8 text-[#d4af37]" />
              </div>

              <div className="space-y-2">
                <span
                  className={`inline-block px-4 py-1 rounded-full text-xs font-bold border ${result.badgeColor}`}
                >
                  {result.level}
                </span>
                <h3 className="text-3xl font-extrabold text-white">
                  {studentName}, you scored{' '}
                  <span className="text-gold-gradient">
                    {score} / {questions.length}
                  </span>
                </h3>
                <p className="text-sm text-zinc-300 max-w-xl mx-auto leading-relaxed">
                  {result.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left pt-2">
                <div className="p-4 rounded-2xl bg-[#09090b] border border-white/10">
                  <div className="text-[11px] uppercase tracking-wider text-[#d4af37] font-bold mb-1">
                    Recommended Course
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {result.recommendedProgram}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#09090b] border border-white/10">
                  <div className="text-[11px] uppercase tracking-wider text-[#d4af37] font-bold mb-1 flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" /> Recommended Book
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {result.recommendedBook}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={`https://wa.me/919866742792?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-6 py-3.5 rounded-full text-sm font-bold bg-emerald-500 text-[#052e16] hover:bg-emerald-400 transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" /> Send Score &amp; Book Free Demo
                </a>
                <Link
                  href="/materials"
                  className="btn-gold px-6 py-3.5 rounded-full text-sm inline-flex items-center justify-center gap-2"
                >
                  View Study Materials
                </Link>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-[#f3d98b] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Retake Test
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}