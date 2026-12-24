'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Reviews', path: '/reviews' },
  { name: 'Materials', path: '/materials' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#09090b]/95 backdrop-blur-xl border-b border-[#d4af37]/25 py-2 shadow-2xl'
          : 'bg-[#09090b]/85 backdrop-blur-md border-b border-white/5 py-2.5'
      }`}
    >
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex items-center justify-between">
          {/* Logo Only (Attractive & Clean) */}
      <Link href="/" className="flex items-center group" aria-label="KAL-KI Spoken English Home">
  <div className="relative h-10 w-40 sm:h-12 sm:w-48 flex-shrink-0">
    <Image
      src="/kalki-logo-horizontal.png"
      alt="KAL-KI Spoken English"
      fill
      priority
      className="object-contain object-left transition-transform duration-300 group-hover:scale-[1.03]"
    />
  </div>
</Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-[#f3d98b] bg-[#d4af37]/15 border border-[#d4af37]/30'
                      : 'text-zinc-300 hover:text-[#f3d98b] hover:bg-white/5'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+919866742792"
              className="flex items-center gap-2 text-sm text-zinc-300 hover:text-[#f3d98b] transition-colors px-2"
            >
              <PhoneCall className="w-4 h-4 text-[#d4af37]" />
              <span>98667 42792</span>
            </a>
            <Link
              href="/contact"
              className="btn-gold px-5 py-2.5 rounded-full text-sm shadow-lg"
            >
              Book Demo Class
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg text-zinc-200 hover:text-[#f3d98b] hover:bg-white/5 border border-white/10"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pb-4 border-t border-white/10 pt-4 space-y-2 animate-fade-up">
            {navLinks.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#d4af37]/15 text-[#f3d98b] border border-[#d4af37]/30'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <div className="pt-3 flex flex-col gap-2.5">
              <a
                href="tel:+919866742792"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-[#d4af37]/30 text-[#f3d98b] text-sm font-semibold"
              >
                <PhoneCall className="w-4 h-4" />
                Call: +91 98667 42792
              </a>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-gold w-full py-3 rounded-xl text-center text-sm"
              >
                Book Free Demo Class
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}