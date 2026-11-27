import Script from 'next/script';
import Layout from '../../components/layout/Layout';
import ContactForm from '../../components/contact/ContactForm';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://ufdevs.live';

export const metadata = {
  title: 'Contact UFDevs LLC — Hire IIT Patna Full-Stack, Flutter & AI Engineers',
  description:
    'Start your Next.js, Flutter iOS/Android, Python/Node.js, or HL7 FHIR project with D-U-N-S® registered UFDevs LLC. Serving startups in the US, Australia & India.',
  keywords: [
    'contact UFDevs',
    'hire Flutter developer India US Australia',
    'hire Next.js agency',
    'Ramesh Vishwakarma contact',
    'UFDevs LLC email WhatsApp',
  ],
  alternates: {
    canonical: `${siteUrl}/contact`,
  },
  openGraph: {
    title: 'Contact UFDevs LLC — Direct Engineering Consultation',
    description:
      'D-U-N-S® registered engineering studio led by IIT Patna’s Ramesh Vishwakarma. Get an architecture review within 4 hours.',
    url: `${siteUrl}/contact`,
    type: 'website',
  },
};

const contactJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact UFDevs LLC',
  url: `${siteUrl}/contact`,
  mainEntity: {
    '@type': 'Organization',
    name: 'UFDevs LLC',
    email: 'ufdevsllc@gmail.com',
    telephone: '+917510060787',
    areaServed: ['United States', 'Australia', 'India'],
  },
};

export default function ContactPage() {
  return (
    <Layout>
      <Script id="contact-jsonld" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(contactJsonLd)}
      </Script>
      <div className="pt-16 bg-black min-h-screen">
        <ContactForm />
      </div>
    </Layout>
  );
}
