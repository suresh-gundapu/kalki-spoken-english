import Link from 'next/link';
import Image from 'next/image';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050507] border-t border-[#d4af37]/20 text-zinc-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-14 w-14 flex-shrink-0">
                <Image
                  src="/kalki-logo.png"
                  alt="KAL-KI Spoken English"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <div className="text-xl font-bold tracking-widest text-gold-gradient leading-none">
                  KAL-KI
                </div>
                <div className="text-[11px] tracking-[0.2em] text-zinc-400 uppercase mt-1">
                  Spoken English
                </div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-zinc-400">
              Empowering students, professionals, and homemakers with fluent Spoken English,
              Business Communication, and Interview Mastery for over 25+ years.
            </p>
            <a
              href="https://wa.me/919866742792?text=Hello%20Sitaram%20Sir%2C%20I%20would%20like%20to%20know%20more%20about%20KAL-KI%20Spoken%20English%20classes."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/25 text-sm font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-base mb-5 tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: 'Home', href: '/' },
                { name: 'About Sitaram Sir', href: '/about' },
                { name: 'Courses & Services', href: '/services' },
                { name: 'Study Materials Store', href: '/materials' },
                { name: 'Student Reviews', href: '/reviews' },
                { name: 'Contact Us', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#f3d98b] transition-colors inline-flex items-center gap-1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs & Legal */}
          <div>
            <h4 className="text-white font-semibold text-base mb-5 tracking-wide">
              Our Programs
            </h4>
            <ul className="space-y-3 text-sm mb-6">
              <li>Spoken English (Telugu & Hindi Medium)</li>
              <li>Business Communication</li>
              <li>Interview & Soft Skills</li>
              <li>IELTS & Corporate Training</li>
              <li>Digital E-Books & Study Kits</li>
            </ul>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-zinc-500 pt-2 border-t border-white/5">
              <Link href="/privacy" className="hover:text-[#f3d98b]">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#f3d98b]">
                Terms
              </Link>
              <Link href="/refund" className="hover:text-[#f3d98b]">
                Refund Policy
              </Link>
            </div>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-base mb-5 tracking-wide">
              Get in Touch
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                <span>Jagannaickpur, Kakinada - 533002, Andhra Pradesh</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#d4af37] flex-shrink-0" />
                <a
                  href="tel:+919866742792"
                  className="hover:text-[#f3d98b] transition-colors font-medium text-zinc-200"
                >
                  +91 98667 42792
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#d4af37] flex-shrink-0" />
                <a
                  href="mailto:spokenenglishkalki@gmail.com"
                  className="hover:text-[#f3d98b] transition-colors break-all"
                >
                  spokenenglishkalki@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>&copy; {currentYear} KAL-KI Spoken English. All rights reserved.</p>
          <a
            href="https://www.spokenenglishkalki.com"
            className="inline-flex items-center gap-1 text-zinc-400 hover:text-[#f3d98b] transition-colors"
          >
            spokenenglishkalki.com <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}