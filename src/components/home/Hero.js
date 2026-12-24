import Link from 'next/link';
import { FiArrowDown, FiShield } from 'react-icons/fi';
import ProductShowcase from './ProductShowcase';

const PROOF = [
  {
    value: '3 Systems',
    label: 'NDA-protected builds passed all Indian Gov audits (WASA · MASA · VAPT)',
  },
  {
    value: 'FHIR® & ABDM',
    label: 'Medblocks × NHA certified · DPDP Act & Maharashtra rate-rule ready',
  },
  {
    value: 'HIPAA & E2E',
    label: 'Curve25519 + AES-GCM encryption · Strict client & patient NDA privacy',
  },
];

const COMPLIANCE_TAGS = ['HL7 FHIR®', 'NHA / ABDM', 'DPDP Act', 'HIPAA', 'WASA · MASA · VAPT', 'Strict NDA'];

const Hero = () => (
  <section id="hero" aria-labelledby="hero-title" className="relative pt-24 pb-14 sm:pt-28 lg:pt-30 lg:pb-20">
    <div className="container mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-ink-muted">
            <FiShield className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>UFDevs LLC · HealthTech &amp; Compliance · D-U-N-S® Registered</span>
          </p>
          <h1
            id="hero-title"
            className="mt-4 font-display text-[2.25rem] leading-[1.05] sm:text-5xl lg:text-[3.35rem] font-semibold tracking-[-0.03em] text-ink"
          >
            HealthTech software built for FHIR®, ABDM, DPDP &amp; HIPAA.
          </h1>
          <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-ink-muted">
            We engineer NHA-aligned clinical platforms, ClinicOS 3D bilingual booking &amp; OPD billing, and
            WASA/MASA/VAPT-hardened apps. Proven across{' '}
            <strong className="text-ink font-medium">3 NDA-protected systems</strong> that passed all Indian
            government audits—because your IP and patient privacy come first.
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="HealthTech compliance standards">
            {COMPLIANCE_TAGS.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-0.5 text-[11px] font-medium text-ink-muted"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Link href="/pricing-calculator" className="btn btn-primary px-6">
              Estimate your project
            </Link>
            <a
              href="#portfolio"
              className="link-quiet inline-flex items-center gap-2 text-[0.9375rem] font-medium self-start sm:self-auto"
            >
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
                <span className="block font-display text-xl sm:text-2xl font-semibold text-ink">
                  {item.value}
                </span>
                <span className="mt-1 block text-[0.8125rem] leading-snug text-ink-muted">
                  {item.label}
                </span>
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
