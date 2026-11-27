import Layout from '../components/layout/Layout';
import Hero from '../components/home/Hero';
import Services from '../components/home/Services';
import About from '../components/home/About';
import Projects from '../components/home/Projects';
import AeoFaq from '../components/home/AeoFaq';
import PriceCalculator from '../components/pricing/PriceCalculator';
import ContactForm from '../components/contact/ContactForm';
import { AEO_FAQS } from '../data/portfolioData';

export const metadata = {
  title: 'UFDevs LLC — AI, Flutter Mobile & Next.js Engineering | US, Australia & India',
  description:
    'D-U-N-S® registered software agency led by IIT Patna scholar Ramesh Vishwakarma. Builders of CLOX (Australia), Second Innings (10K+ MAU, US), Bamon’s Kitchen (US), and 9+ Play Store AI apps.',
  keywords:
    'UFDevs, UFDevs LLC, Ramesh Vishwakarma IIT Patna, Flutter app development, Next.js web development, Australian logistics software CLOX, Second Innings 10K MAU, HL7 FHIR Medblocks developer, D-U-N-S registered agency',
};

export default function Home() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: AEO_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />
      <Projects />
      <Services />
      <About />
      <AeoFaq />
      <PriceCalculator />
      <ContactForm />
    </Layout>
  );
}
