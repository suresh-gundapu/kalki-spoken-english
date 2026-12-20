import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Privacy Policy',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-32 pb-20">
        <div className="luxury-card rounded-3xl p-8 sm:p-12 space-y-6 text-zinc-300 text-sm sm:text-base leading-relaxed">
          <h1 className="text-3xl sm:text-4xl font-bold text-gold-gradient">Privacy Policy</h1>
          <p className="text-xs text-zinc-500">Last updated: December 20, 2026</p>
          <p>
            At <strong>KAL-KI Spoken English</strong>, accessible from{' '}
            <strong>www.spokenenglishkalki.com</strong>, one of our main priorities is the privacy
            of our visitors. This Privacy Policy document contains types of information collected
            and recorded by KAL-KI Spoken English and how we use it.
          </p>
          <h2 className="text-xl font-bold text-white pt-2">Information We Collect</h2>
          <p>
            Personal information such as your Name, Email Address, and Phone Number is collected
            only when you voluntarily submit a contact form, book a demo class, or purchase digital
            study materials.
          </p>
          <h2 className="text-xl font-bold text-white pt-2">How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide, operate, and maintain our website and online/offline classes</li>
            <li>Process your study material orders securely via Razorpay</li>
            <li>Send order confirmations, demo class details, and support updates</li>
            <li>Improve and personalize our training programs</li>
          </ul>
          <p>
            For privacy queries, contact us at{' '}
            <a href="mailto:spokenenglishkalki@gmail.com" className="text-[#f3d98b] underline">
              spokenenglishkalki@gmail.com
            </a>{' '}
            or call <strong className="text-white">+91 98667 42792</strong>.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}