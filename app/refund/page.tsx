import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Cancellation & Refund Policy',
};

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-32 pb-20">
        <div className="luxury-card rounded-3xl p-8 sm:p-12 space-y-6 text-zinc-300 text-sm sm:text-base leading-relaxed">
          <h1 className="text-3xl sm:text-4xl font-bold text-gold-gradient">
            Cancellation &amp; Refund Policy
          </h1>
          <p>
            Thank you for choosing <strong>KAL-KI Spoken English</strong>.
          </p>
          <h2 className="text-xl font-bold text-white pt-2">Digital Study Materials</h2>
          <p>
            Since we issue digital products (PDFs, E-Books, and ZIP study kits) that are
            downloadable immediately after payment confirmation,{' '}
            <strong className="text-white">we generally do not offer refunds</strong> once the
            download link is delivered.
          </p>
          <p>
            However, if you face any technical issue and are unable to download your file, please
            contact us at{' '}
            <a href="mailto:spokenenglishkalki@gmail.com" className="text-[#f3d98b] underline">
              spokenenglishkalki@gmail.com
            </a>{' '}
            or call <strong className="text-white">+91 98667 42792</strong> within 7 days. We
            will ensure you receive your complete material promptly.
          </p>
          <h2 className="text-xl font-bold text-white pt-2">Live Classes Satisfaction Guarantee</h2>
          <p>
            For our live Spoken English classes, if you are not satisfied with even a single
            session, your class fee will be refunded as per our student satisfaction guarantee.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}