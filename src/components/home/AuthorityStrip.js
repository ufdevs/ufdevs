import Image from 'next/image';
import { FiArrowUpRight } from 'react-icons/fi';
import { AUTHORITY_PROFILES } from '../../data/portfolioData';

const CREDENTIALS = [
  {
    id: 'duns',
    title: 'D-U-N-S® 772076771',
    issuer: 'Dun & Bradstreet registration',
    image: '/images/og/duns.png',
    imageAlt: 'Dun & Bradstreet email confirming the D-U-N-S number for UFDEVS',
    href: '/images/og/duns.png',
    linkLabel: 'View registration',
  },
  {
    id: 'iitp-fullstack',
    title: 'Full Stack Web Development, 2nd place',
    issuer: 'IIT Patna',
    image: '/images/og/ramesh_iitp_full_stack_winner.jpeg',
    imageAlt: 'Ramesh Vishwakarma receiving 2nd place at the IIT Patna Full Stack Web Development competition',
    href: 'https://www.instagram.com/p/DJT-QJQzHR7/?bqrl=NHphOXAxZTR1bHl2',
    linkLabel: 'View award post',
  },
  {
    id: 'iitp-webdev',
    title: 'Web Development, 2nd place',
    issuer: 'IIT Patna',
    image: '/images/og/ramesh_iitp_winner.jpeg',
    imageAlt: 'Ramesh Vishwakarma recognised at the IIT Patna Web Development competition',
    href: 'https://www.instagram.com/p/DHBazXozg4g/?bqrl=MXRjMXA2Y3A5dHJtNg==',
    linkLabel: 'View award post',
  },
  {
    id: 'fhir',
    title: 'HL7 FHIR® certificate',
    issuer: 'Medblocks × NHA',
    image: null,
    href: 'https://medblocks.com/certificates/92dc991d-9d39-4f46-8790-390353c1d203',
    linkLabel: 'Verify certificate',
  },
];

const AuthorityStrip = () => (
  <section aria-labelledby="authority-title" className="border-y border-white/[0.07] bg-obsidian-900">
    <div className="container mx-auto px-4 sm:px-6 py-12 lg:py-14">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-3">
          <h2 id="authority-title" className="font-display text-2xl font-semibold tracking-tight text-ink">
            Verified, with links to the proof.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Every credential below opens its source.
          </p>
        </div>

        <ul className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 border-t border-white/[0.08] sm:border-t-0">
          {CREDENTIALS.map((c, i) => (
            <li
              key={c.id}
              className={`flex gap-4 py-5 border-b border-white/[0.08] ${
                i % 2 === 1 ? 'sm:border-l sm:pl-6' : 'sm:pr-6'
              } ${i >= 2 ? 'sm:border-b-0' : ''}`}
            >
              {c.image ? (
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-white">
                  <Image src={c.image} alt={c.imageAlt} fill sizes="56px" className="object-cover object-left-top" />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="grid h-14 w-14 shrink-0 place-items-center rounded-lg border border-white/10 bg-obsidian-800 font-display text-sm font-semibold text-ink"
                >
                  FHIR
                </span>
              )}
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-snug text-ink">{c.title}</p>
                <p className="mt-0.5 text-xs text-ink-muted">{c.issuer}</p>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-ink link-quiet"
                >
                  {c.linkLabel}
                  <FiArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  <span className="sr-only">: {c.title}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 flex flex-col gap-4 border-t border-white/[0.08] pt-6 md:flex-row md:items-center">
        <p className="text-sm text-ink-muted md:w-48 shrink-0">Public profiles</p>
        <ul className="flex flex-wrap gap-2">
          {AUTHORITY_PROFILES.map((p) => (
            <li key={p.id}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-sm text-ink hover:border-white/30 transition-colors"
              >
                {p.label}
                <FiArrowUpRight className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default AuthorityStrip;
