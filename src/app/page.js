import Layout from '../components/layout/Layout';
import Hero from '../components/home/Hero';
import AuthorityStrip from '../components/home/AuthorityStrip';
import Process from '../components/home/Process';
import Projects from '../components/home/Projects';
import PricingTiers from '../components/pricing/PricingTiers';
import PriceCalculator from '../components/pricing/PriceCalculator';
import BlogHub from '../components/home/BlogHub';
import AeoFaq from '../components/home/AeoFaq';
import ContactForm from '../components/contact/ContactForm';
import { AEO_FAQS } from '../data/portfolioData';

export const metadata = {
  title: 'UFDevs LLC — Web, Mobile & AI Software for US, Australia & India Startups',
  description:
    'D-U-N-S® registered studio led by IIT Patna’s Ramesh Vishwakarma. Builders of CLOX (Australia), Second Innings (10,000+ MAU, US), Bamon’s Kitchen (5,000+ MAU, US), InvipRide and 8 live Google Play apps including MateGPT, GPTAstro, PhotoGPT and ExNow. MVPs from ₹30,000 (~$360).',
  keywords:
    'UFDevs, UFDevs LLC, Ramesh Vishwakarma IIT Patna, Flutter app development, Next.js web development, CLOX Australia, Second Innings, MateGPT, GPTAstro, AstroGPT, PhotoGPT, ExNow, HL7 FHIR developer, D-U-N-S registered agency, app development cost calculator',
  alternates: { canonical: '/' },
};

export default function Home() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: AEO_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Hero />
      <AuthorityStrip />
      <Projects />
      <Process />
      <div className="border-t border-white/[0.07] bg-obsidian-900">
        <PricingTiers />
        <PriceCalculator />
      </div>
      <BlogHub />
      <AeoFaq />
      <ContactForm />
    </Layout>
  );
}
