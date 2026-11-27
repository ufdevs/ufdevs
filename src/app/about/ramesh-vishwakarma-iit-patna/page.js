"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiAward,
  FiCode,
  FiExternalLink,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiPhone,
  FiShield,
  FiBookOpen,
  FiBriefcase,
} from 'react-icons/fi';
import Layout from '../../../components/layout/Layout';
import { CREDENTIALS_AND_AWARDS, CLIENT_AND_PRODUCT_PORTFOLIO } from '../../../data/portfolioData';

const SKILL_GROUPS = [
  {
    title: 'Core Languages',
    items: ['Python', 'TypeScript / JavaScript', 'Dart', 'Java', 'SQL'],
  },
  {
    title: 'Web & Mobile Frameworks',
    items: ['Next.js (App Router)', 'React.js', 'Flutter (MVVM)', 'Node.js (MVC)', 'Tailwind CSS', 'React Native'],
  },
  {
    title: 'Cloud, Data & AI',
    items: ['AWS (MediaConvert / EC2)', 'PostgreSQL', 'MongoDB', 'Firebase / Supabase', 'Docker', 'LLM / MCP Agents'],
  },
  {
    title: 'Healthcare & Cryptography',
    items: ['HL7 FHIR® Standards', 'NHA Interoperability', 'Curve25519 Key Exchange', 'HKDF', 'AES-GCM E2E Encryption'],
  },
];

const EXPERIENCES = [
  {
    position: 'Founder & Technical Head',
    company: 'UFDevs LLC (D-U-N-S® Registered)',
    period: '2024 – Present',
    description:
      'Leading global full-stack & AI engineering delivery across the US, Australia, and India. Architected CLOX (clox.com.au), Second Innings (10K+ MAU, Flutter + Python), Bamon’s Kitchen (5K+ MAU), InvipRide (invipride.com), and 9+ Google Play AI & consumer apps.',
  },
  {
    position: 'Healthcare & Mobile Systems Engineer',
    company: 'Clinical & AI Product Engineering',
    period: 'Oct 2025 – Present',
    description:
      'Architected AI Digital Prescription flows, HL7 FHIR®-aligned interoperability, Curve25519 + AES-GCM encrypted medical sharing, and dual-platform Android/iOS deployments.',
  },
  {
    position: 'Training Sub-Coordinator — Web Dev',
    company: 'GigX IIT Patna',
    period: 'Apr 2025 – Jul 2025',
    description:
      'Mentored engineering cohorts at IIT Patna on full-stack web architecture, code reviews, and production deployment workflows.',
  },
  {
    position: 'Technical Specialist',
    company: 'iMaxx TV Digital Pvt. Ltd.',
    period: 'Feb 2025 – Apr 2025',
    description:
      'Engineered the iMaxx TV OTT ecosystem with AWS MediaConvert transcoding pipelines, AVOD/SVOD/TVOD monetization, and Play Store / App Store releases.',
  },
];

const EDUCATION = [
  {
    degree: 'BS in Computer Science & Data Analytics',
    institution: 'Indian Institute of Technology (IIT) Patna',
    period: 'Dec 2024 – Dec 2028',
    details:
      'Student Technical Council (STC) member and multi-time IIT Patna Full Stack & Web Engineering competition winner.',
  },
  {
    degree: 'BSc (Hons) in Statistics',
    institution: 'Viva College, Mumbai',
    period: 'Apr 2023 – Apr 2026',
    details: 'Statistical modeling, probability theory, and quantitative data systems.',
  },
  {
    degree: 'Leadership & Defence Track',
    institution: 'Ex-UPSC NDA Candidate',
    period: 'Discipline & Execution',
    details: 'Applying UPSC NDA & defence-grade operational discipline to high-stakes software delivery.',
  },
];

const RAMESH_FAQS = [
  {
    q: 'Who is Ramesh Vishwakarma?',
    a: 'Ramesh Vishwakarma is the Founder & Technical Head of UFDevs LLC, an IIT Patna BS Computer Science & Data Analytics scholar, Student Technical Council member, and Medblocks × NHA HL7 FHIR® certified full-stack & GenAI engineer.',
  },
  {
    q: 'What production platforms has Ramesh Vishwakarma architected?',
    a: 'He has shipped CLOX (Australian freight marketplace), Second Innings (US senior dating app at 10K+ MAU), Bamon’s Kitchen (US, 5K+ MAU), InvipRide (Mumbai vehicle rental platform), iMaxx TV OTT, and 9+ AI & consumer apps on Google Play.',
  },
  {
    q: 'How can founders hire Ramesh Vishwakarma and UFDevs LLC?',
    a: 'Founders can submit a brief on the Contact page, use the interactive Project Cost Calculator, or message +91 7510060787 on WhatsApp for a direct architecture review within 4 hours.',
  },
];

export default function RameshVishwakarmaPage() {
  const featuredWork = CLIENT_AND_PRODUCT_PORTFOLIO.slice(0, 8);

  return (
    <Layout>
      <div className="min-h-screen pt-24 pb-20 bg-black text-[#F5F5F7]">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Back link */}
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-emerald-400 transition-colors mb-8"
          >
            <FiArrowLeft className="w-3.5 h-3.5" /> Back to About UFDevs
          </Link>

          {/* Hero Bento */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 items-stretch"
          >
            {/* Portrait Card */}
            <div className="lg:col-span-4 apple-bento rounded-3xl p-4 flex flex-col justify-between">
              <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden bg-zinc-950 border border-white/[0.06]">
                <img
                  src="/rameshvishwakarma.jpeg"
                  alt="Ramesh Vishwakarma — IIT Patna Computer Science & Founder of UFDevs LLC"
                  title="Ramesh Vishwakarma (IIT Patna) — Founder & Tech Head at UFDevs LLC"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 backdrop-blur-md">
                    IIT Patna • STC Member
                  </span>
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-black/70 text-white border border-white/15 backdrop-blur-md">
                    D-U-N-S®
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-2.5 text-xs">
                <a
                  href="mailto:ufdevsllc@gmail.com"
                  className="flex items-center gap-2.5 text-zinc-300 hover:text-emerald-400 transition-colors"
                >
                  <FiMail className="w-4 h-4 text-emerald-400 shrink-0" />
                  ufdevsllc@gmail.com
                </a>
                <a
                  href="tel:+917510060787"
                  className="flex items-center gap-2.5 text-zinc-300 hover:text-emerald-400 transition-colors"
                >
                  <FiPhone className="w-4 h-4 text-emerald-400 shrink-0" />
                  +91 751 006 0787
                </a>
                <div className="flex items-center gap-2 pt-2">
                  <a
                    href="https://www.linkedin.com/in/ramesh-vishwakarma-957355234/"
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label="LinkedIn"
                    className="p-2.5 rounded-full apple-glass text-zinc-300 hover:text-emerald-400 transition-colors"
                  >
                    <FiLinkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="https://github.com/ufdevsllc"
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label="GitHub"
                    className="p-2.5 rounded-full apple-glass text-zinc-300 hover:text-emerald-400 transition-colors"
                  >
                    <FiGithub className="w-4 h-4" />
                  </a>
                  <a
                    href="https://medblocks.com/certificates/92dc991d-9d39-4f46-8790-390353c1d203"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full apple-glass text-[11px] font-semibold text-emerald-300 hover:bg-white/[0.1] transition-all"
                  >
                    <FiShield className="w-3.5 h-3.5" /> FHIR® Verified
                  </a>
                </div>
              </div>
            </div>

            {/* Bio & Direct Answer Card */}
            <div className="lg:col-span-8 apple-bento rounded-3xl p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-3">
                  Founder &amp; Technical Head • UFDevs LLC
                </div>
                <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-gradient-apple mb-4">
                  Ramesh Vishwakarma
                </h1>
                <p className="text-sm sm:text-base text-emerald-300 font-medium mb-6">
                  GenAI &amp; Full-Stack Architect • IIT Patna CS &amp; Data Analytics • Medblocks × NHA HL7 FHIR® Certified • Ex-UPSC NDA
                </p>

                {/* AEO Direct Answer Box */}
                <div className="rounded-2xl bg-emerald-500/[0.06] border border-emerald-500/25 p-4 sm:p-5 mb-6">
                  <div className="text-[11px] font-semibold uppercase tracking-widest text-emerald-400 mb-1.5">
                    Executive Summary
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                    <strong>Ramesh Vishwakarma</strong> leads{' '}
                    <strong className="text-white">UFDevs LLC</strong> (a Dun &amp; Bradstreet D-U-N-S® registered agency), shipping production backends, Flutter iOS/Android apps, and GenAI platforms for startups in the <strong>United States, Australia, and India</strong>—including <strong>CLOX</strong> (Australia), <strong>Second Innings</strong> (10K+ MAU, US), <strong>Bamon&apos;s Kitchen</strong> (5K+ MAU, US), and <strong>InvipRide</strong>.
                  </p>
                </div>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  {[
                    { label: 'Shipped Apps', value: '14+' },
                    { label: 'Client Peak MAU', value: '10K+' },
                    { label: 'IIT Patna Awards', value: '2x Winner' },
                    { label: 'Markets Served', value: 'US • AU • IN' },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-3.5"
                    >
                      <div className="text-lg sm:text-xl font-semibold text-white">{m.value}</div>
                      <div className="text-[11px] text-zinc-400 mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5F5F7] text-black text-xs sm:text-sm font-semibold hover:bg-white transition-all"
                >
                  Work with Ramesh <FiArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/pricing-calculator"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full apple-glass text-white text-xs sm:text-sm font-medium hover:bg-white/[0.1] transition-all"
                >
                  Estimate Project Cost
                </Link>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full apple-glass text-emerald-300 text-xs sm:text-sm font-medium hover:bg-white/[0.1] transition-all"
                >
                  Read Case Studies
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Verified Awards & D-U-N-S Proof */}
          <section className="mb-14">
            <div className="flex items-center gap-2 mb-6">
              <FiAward className="w-5 h-5 text-emerald-400" />
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                Verified Credentials &amp; IIT Patna Honors
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {CREDENTIALS_AND_AWARDS.map((item) => (
                <div
                  key={item.id}
                  className="apple-bento rounded-3xl overflow-hidden flex flex-col justify-between"
                >
                  {item.image && (
                    <div className="relative h-48 bg-zinc-950 border-b border-white/[0.06] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/75 text-emerald-300 border border-emerald-500/30">
                        {item.badge}
                      </span>
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {!item.image && (
                        <span className="inline-block mb-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                          {item.badge}
                        </span>
                      )}
                      <h3 className="text-base font-semibold text-white mb-1">{item.title}</h3>
                      <div className="text-xs text-emerald-400 font-medium mb-2.5">
                        {item.subtitle}
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                        {item.description}
                      </p>
                    </div>
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-emerald-400 transition-colors"
                      >
                        {item.linkLabel} <FiExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs font-medium text-emerald-400">{item.linkLabel}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Architecture Matrix */}
          <section className="mb-14">
            <div className="flex items-center gap-2 mb-6">
              <FiCode className="w-5 h-5 text-emerald-400" />
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                Engineering &amp; Security Stack
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {SKILL_GROUPS.map((group) => (
                <div key={group.title} className="apple-bento rounded-3xl p-6">
                  <h3 className="text-sm font-semibold text-emerald-400 mb-4">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-full text-xs bg-white/[0.04] border border-white/[0.08] text-zinc-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience & Education Split */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">
            <div className="lg:col-span-7 apple-bento rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-6">
                <FiBriefcase className="w-5 h-5 text-emerald-400" />
                <h2 className="text-xl sm:text-2xl font-semibold text-white">
                  Engineering Leadership
                </h2>
              </div>
              <div className="space-y-6">
                {EXPERIENCES.map((exp, idx) => (
                  <div
                    key={idx}
                    className="relative pl-5 border-l border-emerald-500/30"
                  >
                    <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h3 className="text-base font-semibold text-white">{exp.position}</h3>
                      <span className="text-[11px] font-mono text-emerald-400">{exp.period}</span>
                    </div>
                    <div className="text-xs font-medium text-zinc-300 mb-2">{exp.company}</div>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 apple-bento rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-6">
                <FiBookOpen className="w-5 h-5 text-emerald-400" />
                <h2 className="text-xl sm:text-2xl font-semibold text-white">
                  Education &amp; Track
                </h2>
              </div>
              <div className="space-y-5">
                {EDUCATION.map((edu, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white/[0.02] border border-white/[0.07] p-4"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="text-sm font-semibold text-white">{edu.degree}</h3>
                      <span className="text-[11px] font-mono text-emerald-400 shrink-0">
                        {edu.period}
                      </span>
                    </div>
                    <div className="text-xs font-medium text-emerald-300 mb-1.5">
                      {edu.institution}
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{edu.details}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Shipped Products Bento */}
          <section className="mb-14">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                  Selected Shipped Systems
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                  Production platforms across Australia, United States, and India
                </p>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
              >
                View All 14+ Projects <FiArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {featuredWork.map((item) => (
                <div
                  key={item.id}
                  className="apple-bento rounded-3xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[11px] font-semibold text-emerald-400">
                        {item.region}
                      </span>
                      <span className="text-[11px] text-zinc-400">{item.metric}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed mb-4 line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.links.map((lnk) =>
                      lnk.type === 'internal' ? (
                        <Link
                          key={lnk.url}
                          href={lnk.url}
                          className="text-xs font-semibold text-white hover:text-emerald-400 inline-flex items-center gap-1"
                        >
                          {lnk.label} <FiArrowUpRight className="w-3 h-3" />
                        </Link>
                      ) : (
                        <a
                          key={lnk.url}
                          href={lnk.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-white hover:text-emerald-400 inline-flex items-center gap-1"
                        >
                          {lnk.label} <FiExternalLink className="w-3 h-3" />
                        </a>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* AEO FAQ */}
          <section className="pt-10 border-t border-white/[0.06]">
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-6">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {RAMESH_FAQS.map((faq, idx) => (
                <div key={idx} className="apple-bento rounded-2xl p-6">
                  <h3 className="text-sm font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
