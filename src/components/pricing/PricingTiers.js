import Link from 'next/link';
import { FiCheck } from 'react-icons/fi';
import { PRICING_TIERS } from '../../data/portfolioData';
import { formatINR, formatUSD } from '../../lib/money';

const range = (tier) =>
  tier.inrTo ? `${formatINR(tier.inrFrom)} – ${formatINR(tier.inrTo)}` : `From ${formatINR(tier.inrFrom)}`;
const usdRange = (tier) =>
  tier.inrTo ? `~${formatUSD(tier.inrFrom)} – ${formatUSD(tier.inrTo)}` : `From ~${formatUSD(tier.inrFrom)}`;

const PricingTiers = ({ headingLevel = 'h2' }) => {
  const Heading = headingLevel;
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="pt-20 sm:pt-28 pb-10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <Heading
            id="pricing-title"
            className="lg:col-span-7 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-ink"
          >
            Transparent pricing, from a ₹30,000 MVP to enterprise platforms.
          </Heading>
          <p className="lg:col-span-5 text-base leading-relaxed text-ink-muted">
            Ranges, not teaser prices. Use the calculator below for a scoped estimate, then we agree a fixed quote
            after a call. USD figures are approximate at ₹84 to $1.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 border-y border-white/[0.08] lg:grid-cols-3">
          {PRICING_TIERS.map((tier, i) => (
            <li
              key={tier.id}
              className={`flex flex-col py-8 lg:px-8 ${i > 0 ? 'border-t lg:border-t-0 lg:border-l border-white/[0.08]' : 'lg:pl-0'} ${
                i === PRICING_TIERS.length - 1 ? 'lg:pr-0' : ''
              }`}
            >
              <h3 className="text-base font-semibold text-ink">{tier.name}</h3>
              <p className="mt-3 font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-ink">
                {range(tier)}
              </p>
              <p className="mt-1 text-sm text-ink-muted">{usdRange(tier)} USD</p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-muted">{tier.summary}</p>
              <ul className="mt-5 space-y-2.5">
                {tier.includes.map((line) => (
                  <li key={line} className="flex gap-2.5 text-sm text-ink">
                    <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
                    {line}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <p className="mt-6 text-sm text-ink-muted">
          No discounts that expire, no countdowns. If scope changes, the quote changes with it, in writing.{' '}
          <Link href="#calculator" className="link-quiet">
            Start the estimate
          </Link>
          .
        </p>
      </div>
    </section>
  );
};

export default PricingTiers;
