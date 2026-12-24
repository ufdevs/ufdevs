"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiMaximize2, FiMinimize2 } from 'react-icons/fi';

const LISTINGS = [
  {
    id: 'clinicos-3d',
    mark: 'CO',
    name: 'ClinicOS 3D Live Demo',
    meta: 'Maharashtra · EN & MR booking',
    detail: 'clinicos.ufdevs.live',
    href: 'https://clinicos.ufdevs.live/',
    external: true,
    linkLabel: 'Open ClinicOS 3D live demo',
  },
  {
    id: 'fhir-medblocks',
    mark: 'FH',
    name: 'HL7 FHIR® Certified',
    meta: 'Medblocks × NHA Interoperability',
    detail: 'Verify Certificate',
    href: 'https://medblocks.com/certificates/92dc991d-9d39-4f46-8790-390353c1d203',
    external: true,
    linkLabel: 'Verify HL7 FHIR Medblocks certificate',
  },
  {
    id: 'gov-nda-audits',
    mark: '3×',
    name: '3 Gov-Audited Systems',
    meta: 'WASA · MASA · VAPT Passed',
    detail: 'Strict Client NDA',
    href: '/blog/clinicos-press-release-ufdevs-3d-healthcare-demo-launch',
    external: false,
    linkLabel: 'Read ClinicOS & Gov-audit press release',
  },
  {
    id: 'opd-billing',
    mark: '₹',
    name: 'OPD Billing & Tokens',
    meta: 'Zero-variance Schedule III rates',
    detail: 'Digital Receipts',
    href: '/blog/clinicos-clinic-billing-opd-token-management-maharashtra',
    external: false,
    linkLabel: 'Read OPD billing & token architecture',
  },
  {
    id: 'hipaa-e2e',
    mark: 'E2E',
    name: 'HIPAA & PHI Encryption',
    meta: 'Curve25519 · HKDF · AES-GCM',
    detail: 'Clinical Security',
    href: '/blog/clinicos-hl7-fhir-clinical-interoperability-architecture',
    external: false,
    linkLabel: 'Read FHIR & HIPAA security architecture',
  },
  {
    id: 'abdm-dpdp',
    mark: 'IN',
    name: 'NHA / ABDM & DPDP Act',
    meta: 'Bilingual Consent & Privacy',
    detail: 'Book HealthTech Call',
    href: '/contact',
    external: false,
    linkLabel: 'Book a confidential HealthTech consultation',
  },
];

const STACKED = {
  duns: { left: '0%', top: 44, width: '54%', height: 214, rotate: -5, zIndex: 2 },
  phone: { left: '27%', top: 26, width: '40%', rotate: 0, zIndex: 30 },
  listing: (i) => ({
    left: `${56 + i * 0.6}%`,
    top: 64 + i * 64,
    width: '41%',
    height: 122,
    rotate: 3 - i * 0.6,
    zIndex: 10 + i,
  }),
};

const ListingFace = ({ item, compact }) => (
  <>
    <div className="relative z-10 flex items-start gap-3">
      <span
        aria-hidden="true"
        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-obsidian-700/90 font-display text-sm font-semibold text-ink"
      >
        {item.mark}
      </span>
      <div className="min-w-0">
        <p className="text-[0.8125rem] font-semibold leading-tight text-ink line-clamp-2">{item.name}</p>
        <p className="mt-1 text-xs leading-snug text-ink-muted">{item.meta}</p>
      </div>
    </div>
    <div className="relative z-10 mt-auto flex items-center justify-between gap-2 pt-3">
      <span className="truncate font-mono text-[0.6875rem] text-ink-subtle">{item.detail}</span>
      {!compact && <FiArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-signal" aria-hidden="true" />}
    </div>
  </>
);

const ProductShowcase = () => {
  const [expanded, setExpanded] = useState(false);
  const userToggled = useRef(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      if (userToggled.current) return;
      if (window.scrollY > 48 && window.matchMedia('(min-width: 1024px)').matches) {
        setExpanded(true);
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const transition = reduceMotion
    ? { duration: 0 }
    : { type: 'spring', stiffness: 170, damping: 24, mass: 0.9 };

  const toggle = () => {
    userToggled.current = true;
    setExpanded((v) => !v);
  };

  const cardBase =
    'group overflow-hidden rounded-2xl border border-white/10 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)] hover:border-white/25 transition-colors';

  return (
    <div>
      {/* Desktop: stacked HealthTech & Compliance deck */}
      <div className="hidden lg:block">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-ink-muted">
            HealthTech &amp; compliance proof. {expanded ? 'Showing all eight.' : 'Stacked.'}
          </p>
          <button
            type="button"
            onClick={toggle}
            aria-pressed={expanded}
            aria-controls="showcase-stage"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-1.5 text-sm text-ink hover:border-white/30"
          >
            {expanded ? <FiMinimize2 className="h-4 w-4" aria-hidden="true" /> : <FiMaximize2 className="h-4 w-4" aria-hidden="true" />}
            {expanded ? 'Stack' : 'Expand'}
          </button>
        </div>

        <LayoutGroup>
          <ul
            id="showcase-stage"
            aria-label="HealthTech and compliance proof"
            className={`relative h-[580px] ${
              expanded
                ? 'grid grid-cols-[38%_1fr_1fr] grid-rows-[150px_repeat(3,minmax(0,1fr))] gap-3'
                : ''
            }`}
          >
            <motion.li
              layout
              transition={transition}
              animate={{ rotate: expanded ? 0 : STACKED.phone.rotate }}
              style={
                expanded
                  ? { zIndex: 1 }
                  : { position: 'absolute', left: STACKED.phone.left, top: STACKED.phone.top, width: STACKED.phone.width, zIndex: STACKED.phone.zIndex }
              }
              className={expanded ? 'row-span-4 self-start w-full' : ''}
            >
              <a
                href="https://clinicos.ufdevs.live/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${cardBase} relative block aspect-[472/1024] rounded-[1.75rem] bg-white p-1.5`}
              >
                <span className="relative block h-full w-full overflow-hidden rounded-[1.4rem]">
                  <Image
                    src="/images/press/maharashtra-gr-2026-10-16.png"
                    alt="Official Maharashtra Government Circular (16 October 2026) requiring Marathi and English clinic rate displays, implemented in ClinicOS 3D"
                    fill
                    priority
                    sizes="(min-width: 1024px) 240px, 160px"
                    className="object-cover object-top"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/90 to-transparent px-3 pb-3 pt-12">
                    <span className="block text-[0.8125rem] font-semibold text-ink">ClinicOS 3D · Maharashtra GR</span>
                    <span className="block text-xs text-ink-muted">EN &amp; MR booking · clinicos.ufdevs.live</span>
                  </span>
                </span>
              </a>
            </motion.li>

            <motion.li
              layout
              transition={transition}
              animate={{ rotate: expanded ? 0 : STACKED.duns.rotate }}
              style={
                expanded
                  ? { zIndex: 1 }
                  : { position: 'absolute', left: STACKED.duns.left, top: STACKED.duns.top, width: STACKED.duns.width, height: STACKED.duns.height, zIndex: STACKED.duns.zIndex }
              }
              className={expanded ? 'col-span-2 h-full' : ''}
            >
              <a
                href="/images/og/duns.png"
                target="_blank"
                rel="noopener noreferrer"
                className={`${cardBase} relative block h-full bg-white`}
              >
                <Image
                  src="/images/og/duns.png"
                  alt="Dun & Bradstreet email confirming D-U-N-S number 772076771 issued for UFDEVS"
                  fill
                  sizes="320px"
                  className="object-cover object-left-top"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-obsidian-950/92 px-3 py-2">
                  <span className="text-xs font-semibold text-ink">D-U-N-S® 772076771</span>
                  <span className="text-[0.6875rem] text-ink-muted">Dun &amp; Bradstreet</span>
                </span>
              </a>
            </motion.li>

            {LISTINGS.map((item, i) => {
              const s = STACKED.listing(i);
              return (
                <motion.li
                  key={item.id}
                  layout
                  transition={transition}
                  animate={{ rotate: expanded ? 0 : s.rotate }}
                  whileHover={expanded || reduceMotion ? undefined : { x: -10 }}
                  style={
                    expanded
                      ? { zIndex: 1 }
                      : { position: 'absolute', left: s.left, top: s.top, width: s.width, height: s.height, zIndex: s.zIndex }
                  }
                  className={expanded ? 'h-full min-w-0' : ''}
                >
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.linkLabel}
                      className={`${cardBase} relative flex h-full flex-col bg-obsidian-850 p-3.5`}
                    >
                      <ListingFace item={item} compact={expanded} />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      aria-label={item.linkLabel}
                      className={`${cardBase} relative flex h-full flex-col bg-obsidian-850 p-3.5`}
                    >
                      <ListingFace item={item} compact={expanded} />
                    </Link>
                  )}
                </motion.li>
              );
            })}
          </ul>
        </LayoutGroup>
      </div>

      {/* Mobile and tablet: HealthTech swipe row */}
      <div className="lg:hidden">
        <p className="mb-3 text-sm text-ink-muted">HealthTech &amp; compliance proof. Swipe to browse.</p>
        <ul
          aria-label="HealthTech and compliance proof"
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6"
        >
          <li className="snap-start shrink-0">
            <a
              href="https://clinicos.ufdevs.live/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${cardBase} relative block h-[340px] w-[165px] rounded-[1.5rem] bg-white p-1`}
            >
              <span className="relative block h-full w-full overflow-hidden rounded-[1.25rem]">
                <Image
                  src="/images/press/maharashtra-gr-2026-10-16.png"
                  alt="Official Maharashtra Government Circular (16 Oct 2026) implemented in ClinicOS 3D"
                  fill
                  sizes="165px"
                  className="object-cover object-top"
                />
                <span className="absolute inset-x-0 bottom-0 bg-obsidian-950/90 px-2.5 py-2 text-[11px] font-semibold text-ink">
                  ClinicOS 3D · GR
                </span>
              </span>
            </a>
          </li>
          <li className="snap-start shrink-0">
            <a
              href="/images/og/duns.png"
              target="_blank"
              rel="noopener noreferrer"
              className={`${cardBase} relative flex h-[340px] w-[250px] flex-col bg-white`}
            >
              <span className="relative block flex-1">
                <Image
                  src="/images/og/duns.png"
                  alt="Dun & Bradstreet email confirming D-U-N-S number 772076771 issued for UFDEVS"
                  fill
                  sizes="250px"
                  className="object-cover object-left-top"
                />
              </span>
              <span className="bg-obsidian-950 px-3 py-2.5 text-xs font-semibold text-ink">D-U-N-S® 772076771</span>
            </a>
          </li>
          {LISTINGS.map((item) => (
            <li key={item.id} className="snap-start shrink-0">
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.linkLabel}
                  className={`${cardBase} relative flex h-[340px] w-[210px] flex-col bg-obsidian-850 p-4`}
                >
                  <ListingFace item={item} />
                </a>
              ) : (
                <Link
                  href={item.href}
                  aria-label={item.linkLabel}
                  className={`${cardBase} relative flex h-[340px] w-[210px] flex-col bg-obsidian-850 p-4`}
                >
                  <ListingFace item={item} />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProductShowcase;
