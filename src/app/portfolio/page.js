import Layout from '../../components/layout/Layout';
import Projects from '../../components/home/Projects';
import About from '../../components/home/About';
import ContactForm from '../../components/contact/ContactForm';

export const metadata = {
  title: 'Portfolio — 13+ Shipped Client & AI Products',
  description:
    'Explore UFDevs LLC’s production portfolio: CLOX (Australia Freight Marketplace), Second Innings (10K+ MAU US), Bamon’s Kitchen (US), iMaxx TV OTT, Pitchers AI, and 8+ Google Play AI & consumer apps.',
};

export default function PortfolioPage() {
  return (
    <Layout>
      <div className="pt-20 bg-black">
        <Projects showAllByDefault={true} />
        <About />
        <ContactForm />
      </div>
    </Layout>
  );
}
