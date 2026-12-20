import Link from 'next/link';
import { FiArrowDown } from 'react-icons/fi';
import ProductShowcase from './ProductShowcase';

const PROOF = [
  { value: '10,000+', label: 'monthly active users on Second Innings (US)' },
  { value: '8', label: 'apps live on Google Play under Ufdevs LLC' },
  { value: '5,000+', label: 'monthly active users on Bamon’s Kitchen (US)' },
];

const Hero = () => (
  <section id="hero" aria-labelledby="hero-title" className="relative pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
    <div className="container mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="text-sm text-ink-muted">
            UFDevs LLC · Mumbai · D-U-N-S® registered
          </p>
          <h1
            id="hero-title"
            className="mt-5 font-display text-[2.5rem] leading-[1.04] sm:text-6xl lg:text-[4.1rem] font-semibold tracking-[-0.03em] text-ink"
          >
            We ship production web, mobile and AI software for startups in the US, Australia and India.
          </h1>
          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ink-muted">
            Next.js platforms, Flutter apps for Android and iOS, and Python or Node.js backends with LLM
            features. Led end to end by founder Ramesh Vishwakarma (IIT Patna), from the first scope call to
            the store listing.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
            <Link href="/pricing-calculator" className="btn btn-primary px-6">
              Estimate your project
            </Link>
            <a href="#portfolio" className="link-quiet inline-flex items-center gap-2 text-[0.9375rem] font-medium self-start sm:self-auto">
              View shipped work
              <FiArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <ul className="mt-12 grid grid-cols-1 sm:grid-cols-3 border-t border-white/[0.08]">
            {PROOF.map((item, i) => (
              <li
                key={item.label}
                className={`py-4 sm:pr-5 ${i > 0 ? 'border-t sm:border-t-0 sm:border-l sm:pl-5 border-white/[0.08]' : ''}`}
              >
                <span className="block font-display text-2xl font-semibold text-ink">{item.value}</span>
                <span className="mt-1 block text-[0.8125rem] leading-snug text-ink-muted">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <ProductShowcase />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
