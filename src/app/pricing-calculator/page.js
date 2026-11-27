import Script from 'next/script';
import Layout from '../../components/layout/Layout';
import PriceCalculator from '../../components/pricing/PriceCalculator';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://ufdevs.live';

export const metadata = {
  title: 'Project Cost Calculator — App, Web & AI MVP Estimator (USD / INR)',
  description:
    'Calculate exact development cost and timeline for your Next.js web platform, Flutter iOS/Android app, Python/Node.js backend, or GenAI SaaS with UFDevs LLC (D-U-N-S® registered).',
  keywords: [
    'app development cost calculator',
    'website development cost estimator India US Australia',
    'Flutter app development pricing',
    'Next.js SaaS MVP cost',
    'UFDevs pricing calculator',
    'software development quote estimator',
  ],
  alternates: {
    canonical: `${siteUrl}/pricing-calculator`,
  },
  openGraph: {
    title: 'Project Cost Calculator — App, Web & AI MVP Estimator | UFDevs LLC',
    description:
      'Interactive MVP & enterprise software cost estimator in INR and USD. Built by IIT Patna-led UFDevs LLC.',
    url: `${siteUrl}/pricing-calculator`,
    type: 'website',
  },
};

const calculatorJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'UFDevs Project Cost & Timeline Calculator',
      url: `${siteUrl}/pricing-calculator`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description:
        'Interactive software development pricing calculator for estimating Next.js, Flutter, Python, Node.js, HL7 FHIR, and GenAI project costs in USD and INR.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How much does it cost to build an MVP web or mobile app with UFDevs?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Lean MVPs start at ₹30,000 (~$360 USD) for focused web builds, while full-stack Flutter Android/iOS apps and GenAI SaaS platforms typically range from ₹75,000 to ₹5,00,000+ ($900 to $6,000+ USD) depending on backend complexity.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you support USD, AUD, and INR billing with D-U-N-S® verification?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. UFDevs LLC is officially Dun & Bradstreet (D-U-N-S®) registered, enabling compliant B2B contracting and milestone-based invoicing for startups in the United States, Australia, and India.',
          },
        },
      ],
    },
  ],
};

export default function PricingCalculatorPage() {
  return (
    <Layout>
      <Script id="pricing-calculator-jsonld" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(calculatorJsonLd)}
      </Script>
      <div className="pt-16 bg-black min-h-screen">
        <PriceCalculator />
      </div>
    </Layout>
  );
}
