"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiMaximize2, FiMinimize2 } from 'react-icons/fi';

const LISTINGS = [
  {
    id: 'clox',
    mark: 'CL',
    name: 'CLOX',
    meta: 'Australia · freight marketplace backend',
    detail: 'clox.com.au',
    href: 'https://clox.com.au/',
    linkLabel: 'Open clox.com.au',
    image: '/images/portfolio/clox.jpg',
  },
  {
    id: 'second-innings',
    mark: 'SI',
    name: 'Second Innings: Date Again',
    meta: 'United States · 10,000+ MAU',
    detail: 'com.second.innings',
    href: 'https://play.google.com/store/search?q=second+innings&c=apps',
    linkLabel: 'Open Second Innings on Google Play',
    image: 'https://play-lh.googleusercontent.com/22nC33NLBUbkvO36I19gSUdxICRyid-N5UdFrebEXZyIC_dW1v3iwJVjSuCUfmbvasvkk0xdIVROcFSX6CyoNak=w5120-h2880',
  },
  {
    id: 'mategpt',
    mark: 'M',
    name: 'MateGPT: AI Dating App',
    meta: 'v1.8.4 · 12 languages',
    detail: 'in.ai.dating',
    href: 'https://play.google.com/store/apps/details?id=in.ai.dating',
    linkLabel: 'Open MateGPT on Google Play',
    image: 'https://play-lh.googleusercontent.com/_4nHoKuwiHrk59avmqneHTDsYmNH_WmDKaHXbiPmPQRM3bJAiMLcEbiEavpGndUYtALdiWEDA1U0N2gTDLyArA=w1052-h592',
  },
  {
    id: 'gptastro',
    mark: 'GA',
    name: 'GPTAstro: Rashifal Astrology AI',
    meta: 'v1.3.0 · Hindi and English',
    detail: 'com.ufdevs.astrologyai',
    href: 'https://play.google.com/store/apps/details?id=com.ufdevs.astrologyai',
    linkLabel: 'Open GPTAstro on Google Play',
    image: 'https://play-lh.googleusercontent.com/SeUuT3wZlXlFsyEnUSdSnmWgO126y7CNZFC1zxF4n3AIHlETobcKPnrqaR2S-ayugq1vQmsvsLBcJ2C0PqmnuA=w1052-h592',
  },
  {
    id: 'photogpt',
    mark: 'PG',
    name: 'PhotoGPT: Trending Image Prompt',
    meta: 'v1.1.2 · AI photo prompts',
    detail: 'com.photogpt.image_prompt',
    href: 'https://play.google.com/store/apps/details?id=com.photogpt.image_prompt',
    linkLabel: 'Open PhotoGPT on Google Play',
    image: 'https://play-lh.googleusercontent.com/Lal37Woco72XyoP7VDf9s9jzaqMgiKVZAOC-BnRWVq1rsDJ1AsQSRnMDCmpkTMYrdMMehSj-p3mbJ2GxkRPo2g=w5120-h2880-rw',
  },
  {
    id: 'exnow',
    mark: 'EX',
    name: 'ExNow: People & Events Nearby',
    meta: 'v1.10.2 · exnow.in',
    detail: 'in.ufdevsllc.exnearby',
    href: 'https://play.google.com/store/apps/details?id=in.ufdevsllc.exnearby',
    linkLabel: 'Open ExNow on Google Play',
    image: 'https://play-lh.googleusercontent.com/mtBcmreuow2NZPjKqgqOezozvspTOTnUzia4HS4pxXL5FlNGrA8ktS5O0d_vYmtju1RFExW-qtcPNuIrb2nK9Q=w5120-h2880-rw',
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
    {item.image && (
      <span aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={item.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 260px, 210px"
          className="object-cover opacity-30 transition-opacity duration-200 group-hover:opacity-45"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/80 to-obsidian-950/55" />
      </span>
    )}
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
      {/* Desktop: stacked deck that expands into a grid at a fixed height */}
      <div className="hidden lg:block">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-ink-muted">
            Shipped work, real assets. {expanded ? 'Showing all eight.' : 'Stacked.'}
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
            aria-label="Shipped products"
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
                href="#portfolio-sheru-bhai"
                className={`${cardBase} relative block aspect-[472/1024] rounded-[1.75rem] bg-obsidian-800 p-1.5`}
              >
                <span className="relative block h-full w-full overflow-hidden rounded-[1.4rem]">
                  <Image
                    src="/images/sheru-bhai-mumbai-mission.png"
                    alt="Sheru Bhai: Mumbai Mission in-game screen showing a lion-headed hero in a white suit on a Mumbai street beside Pappu Tea Stall, with a mission prompt, minimap and action controls"
                    fill
                    priority
                    sizes="(min-width: 1024px) 240px, 160px"
                    className="object-cover"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/85 to-transparent px-3 pb-3 pt-10">
                    <span className="block text-[0.8125rem] font-semibold text-ink">Sheru Bhai: Mumbai Mission</span>
                    <span className="block text-xs text-ink-muted">Mobile action game · coming soon</span>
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
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.linkLabel}
                    className={`${cardBase} relative flex h-full flex-col bg-obsidian-850 p-3.5`}
                  >
                    <ListingFace item={item} compact={expanded} />
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </LayoutGroup>
      </div>

      {/* Mobile and tablet: swipe row */}
      <div className="lg:hidden">
        <p className="mb-3 text-sm text-ink-muted">Shipped work, real assets. Swipe to browse all eight.</p>
        <ul
          aria-label="Shipped products"
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6"
        >
          <li className="snap-start shrink-0">
            <a href="#portfolio-sheru-bhai" className={`${cardBase} relative block h-[340px] w-[157px] rounded-[1.5rem] bg-obsidian-800 p-1`}>
              <span className="relative block h-full w-full overflow-hidden rounded-[1.25rem]">
                <Image
                  src="/images/sheru-bhai-mumbai-mission.png"
                  alt="Sheru Bhai: Mumbai Mission in-game screen on a Mumbai street"
                  fill
                  sizes="160px"
                  className="object-cover"
                />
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
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.linkLabel}
                className={`${cardBase} relative flex h-[340px] w-[210px] flex-col bg-obsidian-850 p-4`}
              >
                <ListingFace item={item} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProductShowcase;
