'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  MessageCircle,
  ChevronDown,
} from 'lucide-react';

const faqs = [
  {
    q: 'Is there a free demo class available?',
    a: 'Yes! We offer a FREE demo class with Sitaram Sir so you can experience our interactive teaching methodology firsthand before joining.',
  },
  {
    q: 'Are classes available both offline and online?',
    a: 'Yes. You can attend offline classes at Jagannaickpur, Kakinada or join our live interactive online batches from anywhere in India or abroad.',
  },
  {
    q: 'Can beginners learn from Telugu or Hindi medium?',
    a: 'Absolutely! We specialize in training beginners from Telugu to English and Hindi to English using simple, scientific methods.',
  },
  {
    q: 'What are your batch sizes and guarantee?',
    a: 'We maintain small batch sizes for personal attention. Plus, we offer a 100% satisfaction guarantee—if you are not satisfied with even one class, your fee is refunded.',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', message: '' });
        setTimeout(() => setSubmitted(false), 6000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-12 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#d4af37]/12 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-2xl mx-auto relative z-10 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
            Contact KAL-KI Spoken English
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-white">
            Get In <span className="text-gold-gradient">Touch</span>
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base">
            Book your Free Demo Class or ask about our Offline (Kakinada) &amp; Online batches.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="pb-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="luxury-card rounded-2xl p-7 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-[#d4af37]" />
            </div>
            <h3 className="text-lg font-bold text-white">Our Location</h3>
            <p className="text-sm text-zinc-400">
              Jagannaickpur, Kakinada - 533002, Andhra Pradesh
            </p>
          </div>

          <div className="luxury-card rounded-2xl p-7 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center">
              <Phone className="w-6 h-6 text-[#d4af37]" />
            </div>
            <h3 className="text-lg font-bold text-white">Phone &amp; WhatsApp</h3>
            <a
              href="tel:+919866742792"
              className="block text-base font-semibold text-[#f3d98b] hover:text-white transition-colors"
            >
              +91 98667 42792
            </a>
          </div>

          <div className="luxury-card rounded-2xl p-7 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/30 flex items-center justify-center">
              <Mail className="w-6 h-6 text-[#d4af37]" />
            </div>
            <h3 className="text-lg font-bold text-white">Email Address</h3>
            <a
              href="mailto:spokenenglishkalki@gmail.com"
              className="block text-sm font-medium text-[#f3d98b] hover:text-white transition-colors break-all"
            >
              spokenenglishkalki@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* Form & Map */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Form */}
          <div className="lg:col-span-6 luxury-card rounded-3xl p-6 sm:p-10">
            <h2 className="text-2xl font-bold text-white mb-2">Send Us a Message</h2>
            <p className="text-sm text-zinc-400 mb-6">
              Fill out the form below and Sitaram Sir will get back to you shortly.
            </p>

            {submitted && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center gap-2.5 text-sm">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                <span>Thank you! Your message has been sent. We will contact you soon.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-xl bg-[#09090b] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37] text-sm"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="e.g. 9866742792"
                  className="w-full px-4 py-3 rounded-xl bg-[#09090b] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37] text-sm"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#09090b] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37] text-sm"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Message / Preferred Batch *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us if you prefer Kakinada Offline or Online classes..."
                  className="w-full px-4 py-3 rounded-xl bg-[#09090b] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37] text-sm"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold flex-1 py-3.5 rounded-full text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
                <a
                  href="https://wa.me/919866742792?text=Hello%20Sitaram%20Sir%2C%20I%20want%20to%20enquire%20about%20KAL-KI%20Spoken%20English."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full text-sm font-semibold bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/25 transition-all inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" /> Direct WhatsApp
                </a>
              </div>
            </form>
          </div>

          {/* Kakinada Google Map */}
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-[#d4af37]/25 shadow-2xl min-h-[420px]">
            <iframe
              src="https://maps.google.com/maps?q=Jagannaickpur,Kakinada,Andhra+Pradesh+533002&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '460px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="KAL-KI Spoken English Location - Jagannaickpur, Kakinada"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-[#0d0d11] border-t border-white/5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
              FAQs
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="luxury-card rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 text-white font-semibold text-sm sm:text-base"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#d4af37] transition-transform flex-shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-zinc-400 leading-relaxed border-t border-white/5 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}