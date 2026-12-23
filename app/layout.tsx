import './globals.css';
import type { Metadata } from 'next';
import { Poppins, Playfair_Display } from 'next/font/google';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import ScrollProgress from '@/components/ScrollProgress';
import AiTutorWidget from '@/components/AiTutorWidget';
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.spokenenglishkalki.com'),
  title: {
    default: 'KAL-KI Spoken English | Best Spoken English Institute in Kakinada & Online',
    template: '%s | KAL-KI Spoken English',
  },
  description:
    'Master Spoken English, Business Communication, Interview Skills & Soft Skills with Sitaram at KAL-KI Spoken English, Jagannaickpur, Kakinada. 25+ years experience. Online & Offline classes + Premium Study Materials.',
  keywords: [
    'KAL-KI Spoken English',
    'Spoken English Kakinada',
    'Best Spoken English Institute in Kakinada',
    'Jagannaickpur Spoken English',
    'Online Spoken English Telugu',
    'Online Spoken English Hindi',
    'Interview Preparation',
    'Business Communication',
    'IELTS Coaching',
    'Sitaram Spoken English',
  ],
  authors: [{ name: 'K. Sitaram' }],
  openGraph: {
    title: 'KAL-KI Spoken English - Master English with Confidence',
    description:
      'Transform your English fluency with 25+ years of expert coaching by Sitaram. Online & Offline classes in Kakinada.',
    url: 'https://www.spokenenglishkalki.com',
    siteName: 'KAL-KI Spoken English',
    images: [
      {
        url: '/sitaram-sir.jpg',
        width: 800,
        height: 800,
        alt: 'KAL-KI Spoken English - Sitaram',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'KAL-KI Spoken English',
    url: 'https://www.spokenenglishkalki.com',
    logo: 'https://www.spokenenglishkalki.com/kalki-logo.png',
    telephone: '+91-9866742792',
    email: 'spokenenglishkalki@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jagannaickpur',
      addressLocality: 'Kakinada',
      addressRegion: 'Andhra Pradesh',
      postalCode: '533002',
      addressCountry: 'IN',
    },
    founder: {
      '@type': 'Person',
      name: 'K. Sitaram',
    },
  };

  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
     <body className={`${poppins.className} bg-[#09090b] text-zinc-100 antialiased`}>
  <ScrollProgress />
  {children}
  <AiTutorWidget />
  <FloatingWhatsApp />
</body>
    </html>
  );
}