"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { FiArrowUpRight, FiShield, FiAward, FiGlobe, FiSmartphone } from 'react-icons/fi';

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const yStage = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const scaleStage = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const opacityGlow = useTransform(scrollYProgress, [0, 0.8], [0.85, 0.2]);

  const heroMetrics = [
    {
      icon: <FiGlobe className="w-4 h-4 text-amber-400" />,
      eyebrow: 'Australia • Logistics',
      value: 'CLOX Freight',
      sub: 'Core backend live • Apps in progress',
    },
    {
      icon: <FiSmartphone className="w-4 h-4 text-rose-400" />,
      eyebrow: 'United States • 10K+ MAU',
      value: 'Second Innings',
      sub: 'Flutter iOS & Android + Python + AI',
    },
    {
      icon: <FiShield className="w-4 h-4 text-emerald-400" />,
      eyebrow: 'Global Verification',
      value: 'D-U-N-S® & FHIR®',
      sub: 'Dun & Bradstreet + Medblocks Certified',
    },
    {
      icon: <FiAward className="w-4 h-4 text-cyan-400" />,
      eyebrow: 'IIT Patna Engineering',
      value: '13+ Shipped',
      sub: 'Play Store, App Store & AI SaaS',
    },
  ];

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-center pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden bg-black"
    >
      {/* Apple Studio Radial Glows */}
      <motion.div
        style={{ opacity: opacityGlow }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-gradient-to-b from-emerald-500/20 via-cyan-500/10 to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] rounded-full bg-emerald-900/15 blur-3xl" />
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Trust Pill */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full apple-glass text-xs font-medium text-zinc-300 mb-7">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>D-U-N-S® Registered</span>
            <span className="text-zinc-600">•</span>
            <span>IIT Patna Led</span>
            <span className="text-zinc-600">•</span>
            <span>US, Australia &amp; India</span>
          </div>

          {/* Keynote Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.035em] leading-[1.05] text-gradient-apple mb-6">
            Software engineered to{' '}
            <span className="text-gradient-emerald">rank, scale &amp; convert.</span>
          </h1>

          <p className="text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-9">
            UFDevs LLC builds production Next.js platforms, Flutter Android &amp; iOS apps, and GenAI backends for ambitious founders—proven across{' '}
            <span className="text-zinc-200 font-medium">CLOX (Australia)</span>,{' '}
            <span className="text-zinc-200 font-medium">Second Innings (10K+ MAU, US)</span>, and{' '}
            <span className="text-zinc-200 font-medium">Bamon&apos;s Kitchen (US)</span>.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-14">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#F5F5F7] text-black text-sm font-semibold tracking-tight hover:bg-white transition-all hover:scale-[1.02]"
            >
              Book Architecture Call
              <FiArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="#portfolio"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full apple-glass text-zinc-100 text-sm font-medium hover:bg-white/[0.1] transition-all"
            >
              Explore 13+ Live Products
            </a>
          </div>
        </motion.div>

        {/* Scroll-linked Apple Bento Proof Dock */}
        <motion.div
          style={{ y: yStage, scale: scaleStage }}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 max-w-6xl mx-auto"
        >
          {heroMetrics.map((item) => (
            <div
              key={item.value}
              className="apple-bento rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  {item.eyebrow}
                </span>
                {item.icon}
              </div>
              <div className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-1">
                {item.value}
              </div>
              <div className="text-xs text-zinc-400 leading-relaxed">{item.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
