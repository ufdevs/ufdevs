"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import {
  FiMonitor,
  FiSmartphone,
  FiCpu,
  FiServer,
  FiShield,
  FiArrowUpRight,
} from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const CAPABILITIES = [
  {
    icon: FiMonitor,
    title: 'Next.js & SEO/AEO/GEO Web',
    badge: 'Web Platforms',
    bannerGrad: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    iconColor: 'text-emerald-400',
    description:
      'Mobile-first web apps engineered with JSON-LD knowledge graphs, llms.txt, and sub-second Core Web Vitals to rank on Google and AI search.',
    link: '/services/web-development',
    span: 'lg:col-span-2',
  },
  {
    icon: FiSmartphone,
    title: 'Flutter Android & iOS Apps',
    badge: 'Cross-Platform',
    bannerGrad: 'from-cyan-500/20 via-sky-500/10 to-transparent',
    iconColor: 'text-cyan-400',
    description:
      'Production dual-platform apps from 0 to 10K+ MAU—proven across Second Innings, CLOX, and 8 live Play Store & App Store launches.',
    link: '/services/mobile-apps',
    span: 'lg:col-span-1',
  },
  {
    icon: FiCpu,
    title: 'GenAI & LLM Product Engineering',
    badge: 'AI / ML',
    bannerGrad: 'from-amber-500/20 via-orange-500/10 to-transparent',
    iconColor: 'text-amber-400',
    description:
      'Custom AI SaaS, PDF contract intelligence, ATS resume engines, AI matchmaking, and prompt studios built with Python & Node.js.',
    link: '/services/custom-software-development',
    span: 'lg:col-span-1',
  },
  {
    icon: FiServer,
    title: 'Marketplace & Logistics Backends',
    badge: 'Scale Systems',
    bannerGrad: 'from-lime-500/20 via-emerald-500/10 to-transparent',
    iconColor: 'text-lime-400',
    description:
      'High-concurrency APIs, protected payment workflows, AWS MediaConvert OTT pipelines, and real-time tracking built for CLOX (Australia).',
    link: '/services/custom-software-development',
    span: 'lg:col-span-1',
  },
  {
    icon: FiShield,
    title: 'HL7 FHIR® & E2E Encrypted HealthTech',
    badge: 'Medblocks Certified',
    bannerGrad: 'from-rose-500/20 via-pink-500/10 to-transparent',
    iconColor: 'text-rose-400',
    description:
      'NHA-compliant clinical interoperability and Curve25519 + AES-GCM encrypted medical chat & prescription systems.',
    link: '/about/ramesh-vishwakarma-iit-patna',
    span: 'lg:col-span-1',
  },
];

const Services = () => {
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!gridRef.current) return;
      const cards = Array.from(gridRef.current.children);
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: 28, scale: 0.97 },
          {
            y: 0,
            scale: 1,
            duration: 0.5,
            delay: (idx % 3) * 0.06,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="py-20 sm:py-28 bg-black border-t border-white/[0.06]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-3">
              Engineering Capabilities
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-gradient-apple">
              Built for global scale.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors shrink-0"
          >
            View all services <FiArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className={`rounded-3xl bg-[#0c1012] border border-white/[0.08] hover:border-emerald-500/35 overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1.5 ${cap.span}`}
              >
                <div className={`p-6 sm:p-8 bg-gradient-to-b ${cap.bannerGrad} flex-1`}>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-black/50 border border-white/10 flex items-center justify-center">
                      <Icon className={`w-5 h-5 ${cap.iconColor}`} />
                    </div>
                    <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-white/[0.08] text-zinc-200 border border-white/[0.1]">
                      {cap.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-white mb-3">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{cap.description}</p>
                </div>

                <div className="px-6 sm:px-8 py-4 border-t border-white/[0.06] flex items-center justify-between">
                  <Link
                    href={cap.link}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 group-hover:text-emerald-300 transition-colors"
                  >
                    Explore capability <FiArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
