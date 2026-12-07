"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { FiArrowRight, FiAward, FiShield } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const HERO_CARDS = [
  {
    id: 'ai-contract-maker',
    badge: 'Live • Play Store',
    title: 'AI Contract Maker: Draft & E-Sign PDFs in Seconds',
    image: '/bitsin.png',
    url: 'https://play.google.com/store/apps/details?id=in.ufdevsllc.pdfgenai',
    external: true,
  },
  {
    id: 'second-innings',
    badge: '10,000+ MAU • US',
    title: 'Second Innings: Flutter & Python Senior Dating App',
    image: '/empowerhr.png',
    url: 'https://play.google.com/store/apps/details?id=com.second.innings',
    external: true,
  },
  {
    id: 'sheru-bhai',
    badge: 'Coming Soon • Game',
    title: 'Sheru Bhai: Mumbai Mission — Action Game',
    image: '/images/sheru-bhai-mumbai-mission.png',
    url: '#portfolio',
    external: false,
  },
  {
    id: 'clox',
    badge: 'Australia • Freight',
    title: 'CLOX: Digital Full-Load Freight Marketplace',
    image: '/sofico.png',
    url: 'https://clox.com.au/',
    external: true,
  },
  {
    id: 'photo-gpt',
    badge: 'Live • Play Store',
    title: 'Photo GPT: Studio-Grade AI Image Prompts',
    image: '/peekbicom.png',
    url: 'https://play.google.com/store/apps/details?id=com.photogpt.image_prompt',
    external: true,
  },
];

const MARQUEE_BRANDS = [
  'CLOX Australia',
  'Second Innings (US)',
  "Bamon's Kitchen (US)",
  'InvipRide',
  'iMaxx TV OTT',
  'Pitchers AI',
  'IIT Patna',
  'Medblocks FHIR®',
  'D-U-N-S® Registered',
];

const AUTHORITY_SHIELDS = [
  { top: 'VERIFIED', label: 'D-U-N-S®', sub: 'Global Entity', accent: 'border-emerald-500' },
  { top: 'IIT PATNA', label: '2nd Place', sub: 'Full Stack Dev', accent: 'border-amber-500' },
  { top: 'IIT PATNA', label: '2nd Place', sub: 'Web Dev', accent: 'border-cyan-500' },
  { top: 'MEDBLOCKS × NHA', label: 'HL7 FHIR®', sub: 'Certified', accent: 'border-rose-500' },
  { top: 'IIT PATNA', label: 'STC Member', sub: 'Tech Council', accent: 'border-emerald-400' },
];

const Hero = () => {
  const sectionRef = useRef(null);
  const bgOrb1Ref = useRef(null);
  const bgOrb2Ref = useRef(null);
  const copyRef = useRef(null);
  const deckRef = useRef(null);
  const cardsRef = useRef([]);
  const shieldsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Multi-layer background & headline parallax
      gsap.to(bgOrb1Ref.current, {
        y: -110,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      gsap.to(bgOrb2Ref.current, {
        y: -160,
        x: 40,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.4,
        },
      });

      gsap.to(copyRef.current, {
        y: -48,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '45% top',
          scrub: 1,
        },
      });

      // Entrance animation for hero copy
      gsap.from(copyRef.current?.children || [], {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
      });

      const mm = gsap.matchMedia();

      // Desktop: stacked fanned arc -> expands into 5-col row on scroll
      mm.add('(min-width: 1024px)', () => {
        const initialStates = [
          { x: 175, y: 32, rotation: -10, scale: 0.88, zIndex: 1 },
          { x: 85, y: 14, rotation: -5, scale: 0.94, zIndex: 5 },
          { x: 0, y: 0, rotation: 0, scale: 1.06, zIndex: 20 },
          { x: -85, y: 14, rotation: 5, scale: 0.94, zIndex: 5 },
          { x: -175, y: 32, rotation: 10, scale: 0.88, zIndex: 1 },
        ];

        cardsRef.current.forEach((card, i) => {
          if (!card) return;
          gsap.set(card, initialStates[i]);
        });

        gsap.to(cardsRef.current, {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          stagger: 0.02,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=280',
            scrub: 0.6,
          },
        });
      });

      // Mobile / Tablet: smooth entrance + subtle vertical parallax on deck
      mm.add('(max-width: 1023px)', () => {
        gsap.from(cardsRef.current, {
          y: 30,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
        });
      });

      if (shieldsRef.current) {
        gsap.fromTo(
          shieldsRef.current.children,
          { y: 24, scale: 0.96 },
          {
            y: 0,
            scale: 1,
            duration: 0.55,
            stagger: 0.07,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: shieldsRef.current,
              start: 'top 92%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="relative overflow-hidden bg-[#040908]">
      {/* Top Hero Gradient Canvas */}
      <div className="relative pt-36 pb-14 sm:pt-44 sm:pb-24">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            ref={bgOrb1Ref}
            className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1100px] h-[620px] rounded-full bg-gradient-to-tr from-emerald-600/35 via-teal-500/25 to-amber-500/20 blur-[120px] will-change-transform"
          />
          <div
            ref={bgOrb2Ref}
            className="absolute bottom-0 right-1/4 w-[650px] h-[380px] rounded-full bg-gradient-to-l from-cyan-500/25 via-emerald-500/20 to-transparent blur-[110px] will-change-transform"
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          {/* Headline */}
          <div ref={copyRef} className="max-w-4xl mx-auto text-center will-change-transform">

            <h1 className="text-3xl sm:text-6xl lg:text-[4.35rem] font-semibold tracking-[-0.03em] leading-[1.08] text-white mb-5">
              Intelligence in every{' '}
              <span className="text-gradient-emerald">App &amp; Platform</span>
            </h1>

            <p className="text-sm sm:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-9 px-2">
              Ship high-ranking Next.js SaaS, Flutter iOS/Android apps, and GenAI products with{' '}
              <strong className="text-white">D-U-N-S® registered UFDevs LLC</strong>.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-12 sm:mb-16">
              <Link
                href="/pricing-calculator"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-zinc-950 text-sm font-semibold shadow-xl shadow-black/30 hover:bg-emerald-50 transition-all hover:-translate-y-0.5"
              >
                Get Instant Estimate
              </Link>
              <a
                href="#portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white text-sm font-semibold hover:text-emerald-300 transition-colors"
              >
                Explore Live Apps <FiArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Mobile-First Horizontal Snap Carousel (< lg) & GSAP Stacked-to-Expanded 5-Col Deck (>= lg) */}
          <div ref={deckRef} className="max-w-6xl mx-auto pt-2 pb-4">
            <div className="flex lg:grid lg:grid-cols-5 gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-4 lg:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 items-stretch">
              {HERO_CARDS.map((card, idx) => {
                const content = (
                  <div
                    ref={(el) => {
                      cardsRef.current[idx] = el;
                    }}
                    className="group h-full w-[76vw] sm:w-[270px] lg:w-auto shrink-0 snap-center rounded-2xl bg-[#F8FAFC] text-zinc-900 p-2.5 shadow-2xl shadow-black/50 border border-white flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-emerald-500/30 cursor-pointer will-change-transform"
                  >
                    <div>
                      <div className="relative h-40 rounded-xl overflow-hidden bg-zinc-900 mb-3">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      </div>
                      <div className="px-1.5">
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-zinc-900 text-white mb-2">
                          {card.badge}
                        </span>
                        <h3 className="text-xs sm:text-sm font-semibold leading-snug text-zinc-900 line-clamp-2 group-hover:text-emerald-700 transition-colors">
                          {card.title}
                        </h3>
                      </div>
                    </div>

                    <div className="px-1.5 pt-3 pb-1 flex justify-end">
                      <span className="w-7 h-7 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-700 group-hover:bg-emerald-500 group-hover:text-white group-hover:border-emerald-500 transition-all">
                        <FiArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );

                return card.external ? (
                  <a
                    key={card.id}
                    href={card.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block shrink-0 lg:shrink h-full"
                  >
                    {content}
                  </a>
                ) : (
                  <a key={card.id} href={card.url} className="block shrink-0 lg:shrink h-full">
                    {content}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Crisp Luminous Trust & Marquee Strip */}
      <div className="bg-[#F8FAFC] text-zinc-900 py-12 sm:py-16 border-t border-zinc-200">
        <div className="container mx-auto px-4 sm:px-6">
          <p className="text-center text-[11px] sm:text-sm font-semibold uppercase tracking-widest text-zinc-500 mb-6">
            Trusted by Founders &amp; Ecosystems Across US, Australia &amp; India
          </p>

          <div className="relative overflow-hidden py-3 mb-10 sm:mb-12">
            <div className="flex w-max animate-marquee gap-6 sm:gap-10 items-center">
              {[...MARQUEE_BRANDS, ...MARQUEE_BRANDS].map((brand, i) => (
                <span
                  key={`${brand}-${i}`}
                  className="text-xs sm:text-base font-semibold tracking-tight text-zinc-700 whitespace-nowrap px-4 py-1.5 rounded-full bg-zinc-100 border border-zinc-200"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-xl sm:text-3xl font-semibold tracking-tight text-zinc-900 inline-flex items-center gap-2">
              <FiShield className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" />
              Verified Credentials &amp; Engineering Honors
            </h2>
          </div>

          <div
            ref={shieldsRef}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 max-w-5xl mx-auto"
          >
            {AUTHORITY_SHIELDS.map((item, idx) => (
              <div
                key={idx}
                className={`rounded-2xl bg-white p-4 sm:p-5 border border-zinc-200 border-b-4 ${item.accent} shadow-sm text-center hover:-translate-y-1 transition-transform`}
              >
                <div className="text-[10px] font-bold tracking-wider uppercase text-zinc-500 mb-1.5">
                  {item.top}
                </div>
                <div className="text-base sm:text-lg font-bold text-zinc-900 flex items-center justify-center gap-1">
                  <FiAward className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{item.label}</span>
                </div>
                <div className="text-[11px] sm:text-xs text-zinc-600 mt-1">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
