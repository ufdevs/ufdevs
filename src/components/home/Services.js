"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  FiMonitor,
  FiSmartphone,
  FiCpu,
  FiServer,
  FiShield,
  FiTrendingUp,
  FiArrowUpRight,
} from 'react-icons/fi';

const Services = () => {
  const capabilities = [
    {
      icon: <FiMonitor className="w-5 h-5 text-emerald-400" />,
      title: 'Next.js & SEO/AEO/GEO Web',
      badge: 'Web Platforms',
      description:
        'Mobile-first, Apple-grade web apps engineered with JSON-LD knowledge graphs, llms.txt, and sub-second Core Web Vitals to rank on Google and AI search.',
      link: '/services/web-development',
      span: 'lg:col-span-2',
    },
    {
      icon: <FiSmartphone className="w-5 h-5 text-cyan-400" />,
      title: 'Flutter Android & iOS Apps',
      badge: 'Cross-Platform',
      description:
        'Production dual-platform apps from 0 to 10K+ MAU—proven across Second Innings, CLOX, and 9+ Play Store & App Store launches.',
      link: '/services/mobile-apps',
      span: 'lg:col-span-1',
    },
    {
      icon: <FiCpu className="w-5 h-5 text-violet-400" />,
      title: 'GenAI & LLM Product Engineering',
      badge: 'AI / ML',
      description:
        'Custom AI SaaS, document/PDF intelligence, ATS resume engines, AI matchmaking, and prompt studios built with Python, Node.js, and modern LLM APIs.',
      link: '/services/custom-software-development',
      span: 'lg:col-span-1',
    },
    {
      icon: <FiServer className="w-5 h-5 text-amber-400" />,
      title: 'Marketplace & Logistics Backends',
      badge: 'Scale Systems',
      description:
        'High-concurrency APIs, protected payment workflows, AWS MediaConvert OTT pipelines, and real-time tracking built for global startups like CLOX (Australia).',
      link: '/services/custom-software-development',
      span: 'lg:col-span-1',
    },
    {
      icon: <FiShield className="w-5 h-5 text-rose-400" />,
      title: 'HL7 FHIR® & E2E Encrypted HealthTech',
      badge: 'Medblocks Certified',
      description:
        'NHA-compliant clinical interoperability and Curve25519 + AES-GCM encrypted medical chat & prescription systems.',
      link: '/about/ramesh-vishwakarma-iit-patna',
      span: 'lg:col-span-1',
    },
  ];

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
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
          >
            View all services <FiArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {capabilities.map((cap, idx) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className={`apple-bento rounded-3xl p-6 sm:p-8 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 ${cap.span}`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center">
                    {cap.icon}
                  </div>
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/[0.05] text-zinc-300 border border-white/[0.07]">
                    {cap.badge}
                  </span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-white mb-3">
                  {cap.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {cap.description}
                </p>
              </div>
              <Link
                href={cap.link}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 group-hover:text-emerald-300 transition-colors"
              >
                Explore capability <FiTrendingUp className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
