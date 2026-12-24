import './globals.css';
import { Bricolage_Grotesque, Geist, Geist_Mono } from 'next/font/google';
import { generateJsonLd } from './jsonld';

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});
const sans = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport = {
  themeColor: '#090B0E',
  colorScheme: 'dark',
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://ufdevs.live';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      'UFDevs LLC — AI, Mobile & Full-Stack Engineering for US, Australia & India Startups | Ramesh Vishwakarma',
    template: '%s | UFDevs LLC',
  },
  description:
    'D-U-N-S® registered software engineering agency led by IIT Patna scholar Ramesh Vishwakarma. Builders of CLOX (Australia), Second Innings (10K+ MAU, US), Bamon’s Kitchen (US), and 8 live Google Play apps.',
  keywords: [
    'UFDevs',
    'UFDevs LLC',
    'Ramesh Vishwakarma',
    'Ramesh Vishwakarma IIT Patna',
    'Flutter app development agency',
    'Next.js web development agency',
    'Australian logistics software developer',
    'US startup tech partner',
    'HL7 FHIR healthcare developer',
    'GenAI app development India',
    'Python backend engineering',
    'Second Innings app developer',
    'CLOX Australia backend developer',
    'D-U-N-S registered software agency',
    'MateGPT AI Dating App',
    'GPTAstro Rashifal Astrology AI',
    'AstroGPT',
    'PhotoGPT Trending Image Prompt',
    'ExNow People Events Nearby',
    'exnow.in',
    'ClinicOS 3D',
    'ABDM NHA healthcare developer India',
    'DPDP Act compliant software',
    'WASA MASA VAPT compliant app development',
    'HIPAA compliant Flutter Next.js developer',
  ],
  openGraph: {
    title: 'UFDevs LLC — Global AI, Mobile & Web Engineering Studio',
    description:
      'D-U-N-S® verified agency led by IIT Patna’s Ramesh Vishwakarma. Shipping production platforms for US, Australian & Indian startups.',
    url: siteUrl,
    siteName: 'UFDevs LLC',
    images: [
      {
        url: '/images/og/duns.png',
        width: 1200,
        height: 630,
        alt: 'UFDevs LLC — D-U-N-S Registered Global Engineering Studio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UFDevs LLC — AI, Mobile & Full-Stack Engineering',
    description:
      'D-U-N-S® verified agency led by IIT Patna scholar Ramesh Vishwakarma. Builders of CLOX (AU), Second Innings (10K+ MAU, US) & 8 live Google Play apps.',
    images: ['/images/og/duns.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  authors: [
    {
      name: 'Ramesh Vishwakarma',
      url: 'https://www.linkedin.com/in/ramesh-vishwakarma-957355234/',
    },
  ],
  creator: 'Ramesh Vishwakarma — IIT Patna',
  publisher: 'UFDevs LLC',
  icons: {
    icon: [
      { url: '/ufdev-favicon.svg', sizes: 'any', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '64x64', type: 'image/x-icon' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
};

export default function RootLayout({ children }) {
  const jsonLd = generateJsonLd(
    siteUrl,
    '/',
    metadata.title.default,
    metadata.description,
    '/images/og/duns.png'
  );

  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} dark`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-obsidian-950 text-ink">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
