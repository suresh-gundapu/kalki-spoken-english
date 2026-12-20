import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Terms & Conditions',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-32 pb-20">
        <div className="luxury-card rounded-3xl p-8 sm:p-12 space-y-6 text-zinc-300 text-sm sm:text-base leading-relaxed">
          <h1 className="text-3xl sm:text-4xl font-bold text-gold-gradient">
            Terms &amp; Conditions
          </h1>
          <p>
            Welcome to <strong>KAL-KI Spoken English</strong> (www.spokenenglishkalki.com). These
            terms and conditions outline the rules and regulations for the use of our website and
            learning resources.
          </p>
          <h2 className="text-xl font-bold text-white pt-2">1. Intellectual Property License</h2>
          <p>
            Unless otherwise stated, KAL-KI Spoken English and K. Sitaram own the intellectual
            property rights for all course material, E-Books, and videos on this website. All
            rights are reserved.
          </p>
          <h2 className="text-xl font-bold text-white pt-2">2. Digital Product Purchases</h2>
          <p>
            When you purchase a digital product (PDF E-Book, Video Course, or ZIP Study Kit) from
            us, it is licensed strictly for your personal learning use. You agree not to
            redistribute, copy, or resell the content.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}