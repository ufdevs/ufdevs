"use client";

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  FiMonitor,
  FiCode,
  FiSmartphone,
  FiSettings,
  FiCheckCircle,
  FiServer,
  FiClock,
  FiDollarSign,
  FiZap,
  FiAward,
  FiArrowUpRight,
  FiArrowLeft,
  FiArrowRight,
  FiShoppingBag,
  FiUsers,
  FiShield,
  FiTruck,
  FiLayers,
  FiRotateCcw,
  FiChevronDown,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const STEPS = [
  { id: 1, label: 'Stages', title: 'Which lifecycle stages do you need?' },
  { id: 2, label: 'Platforms', title: 'Where will your product launch?' },
  { id: 3, label: 'Frontend', title: 'Choose your frontend or mobile framework' },
  { id: 4, label: 'Backend', title: 'Choose your backend & AI architecture' },
  { id: 5, label: 'Industry', title: 'Which industry vertical are you building for?' },
  { id: 6, label: 'Scale', title: 'Select project complexity & delivery speed' },
  { id: 7, label: 'Quote', title: 'Your competitive engineering estimate' },
];

const PRICING_STAGES = [
  {
    id: 'idea',
    title: 'Discovery & Architecture',
    description: 'System design, DB schema, user flows & technical roadmap',
    basePrice: 6000,
    baseDays: 3,
    icon: FiCheckCircle,
  },
  {
    id: 'design',
    title: 'UI/UX Design',
    description: 'High-contrast Figma prototypes, design tokens & mobile-first flows',
    basePrice: 10000,
    baseDays: 5,
    icon: FiMonitor,
  },
  {
    id: 'development',
    title: 'Core Engineering',
    description: 'Frontend, mobile apps, scalable APIs & AI/LLM integrations',
    basePrice: 26000,
    baseDays: 18,
    icon: FiCode,
  },
  {
    id: 'deployment',
    title: 'QA, Cloud & Store Launch',
    description: 'CI/CD, AWS/Vercel deploy, Play Store & Apple App Store submission',
    basePrice: 10000,
    baseDays: 6,
    icon: FiServer,
  },
  {
    id: 'growth',
    title: 'SEO / AEO / GEO Setup',
    description: 'JSON-LD schema, llms.txt, Core Web Vitals & organic ranking setup',
    basePrice: 8000,
    baseDays: 4,
    icon: FiSettings,
  },
];

const PLATFORM_OPTIONS = [
  { id: 'web', label: 'Web App', desc: 'Next.js / React responsive web', icon: FiMonitor, multiplier: 1.0 },
  { id: 'android', label: 'Android App', desc: 'Google Play native/Flutter build', icon: FiSmartphone, multiplier: 1.15 },
  { id: 'ios', label: 'iOS App', desc: 'Apple App Store build', icon: FiSmartphone, multiplier: 1.25 },
  { id: 'tv', label: 'OTT / TV App', desc: 'Streaming & smart TV experience', icon: FiLayers, multiplier: 1.4 },
  { id: 'all', label: 'All Platforms', desc: 'Full Web + Android + iOS suite', icon: FiCheckCircle, multiplier: 1.6 },
];

const FRONTEND_OPTIONS = [
  { id: 'nextjs', label: 'Next.js (SEO/AEO)', desc: 'App Router, SSR & high organic rank', multiplier: 1.15 },
  { id: 'react', label: 'React.js', desc: 'Interactive SPA & SaaS dashboards', multiplier: 1.05 },
  { id: 'flutter', label: 'Flutter (iOS + Android)', desc: 'Single codebase dual-store apps', multiplier: 1.3 },
  { id: 'reactnative', label: 'React Native', desc: 'JS-powered native mobile apps', multiplier: 1.35 },
  { id: 'angular', label: 'Angular', desc: 'Enterprise structured frontend', multiplier: 1.15 },
  { id: 'html', label: 'Static / Landing', desc: 'Fast marketing & conversion pages', multiplier: 0.85 },
];

const BACKEND_OPTIONS = [
  { id: 'node', label: 'Node.js / Express', desc: 'High-concurrency REST & WebSocket APIs', multiplier: 1.1 },
  { id: 'python', label: 'Python / Django / FastAPI', desc: 'Data, ML & scalable microservices', multiplier: 1.25 },
  { id: 'both', label: 'Node.js + Python AI', desc: 'Full-stack web + LLM/RAG agent pipelines', multiplier: 1.45 },
  { id: 'firebase', label: 'Firebase / Supabase', desc: 'Rapid serverless auth & realtime DB', multiplier: 1.0 },
  { id: 'fhir', label: 'HL7 FHIR / Encrypted', desc: 'Clinical interoperability & Curve25519 E2E', multiplier: 1.55 },
  { id: 'none', label: 'Frontend Only', desc: 'Static / CMS / third-party APIs', multiplier: 0.8 },
];

const INDUSTRY_OPTIONS = [
  { id: 'technology', label: 'SaaS & GenAI', icon: FiCode, multiplier: 1.05 },
  { id: 'logistics', label: 'Logistics & Fleet', icon: FiTruck, multiplier: 1.15 },
  { id: 'healthcare', label: 'Healthcare (FHIR)', icon: FiShield, multiplier: 1.25 },
  { id: 'finance', label: 'FinTech', icon: FiDollarSign, multiplier: 1.3 },
  { id: 'ecommerce', label: 'E-Commerce / Food', icon: FiShoppingBag, multiplier: 1.1 },
  { id: 'social', label: 'Social & Dating', icon: FiUsers, multiplier: 1.15 },
];

const COMPLEXITY_OPTIONS = [
  { id: 'simple', label: 'Lean MVP', desc: 'Core workflows, fast launch', multiplier: 0.65 },
  { id: 'medium', label: 'Growth Scale', desc: 'Auth, payments, admin & analytics', multiplier: 1.0 },
  { id: 'complex', label: 'Enterprise / AI', desc: 'Multi-tenant, AI agents, E2E security', multiplier: 1.45 },
];

const TIMEFRAME_OPTIONS = [
  { id: 'standard', label: 'Standard Sprint', desc: 'Balanced velocity & QA', cost: 1.0, time: 1.0 },
  { id: 'expedited', label: 'Expedited Launch', desc: 'Priority dedicated squad', cost: 1.25, time: 0.7 },
];

const CALCULATOR_FAQS = [
  {
    q: 'How accurate is the UFDevs Project Cost Calculator?',
    a: 'Our interactive estimator uses real production benchmarks from 25+ shipped platforms including CLOX (Australia), Second Innings (US, 10K+ MAU), InvipRide, and Bamon’s Kitchen. Final fixed-price quotes are locked after a 20-minute architecture call.',
  },
  {
    q: 'What is the starting cost for an MVP web or mobile app at UFDevs?',
    a: 'Lean MVPs start around ₹25,000–₹35,000 (~$300–$420 USD) for focused web builds, while full-stack Flutter Android/iOS apps and GenAI SaaS platforms competitively range from ₹60,000 to ₹2,50,000+ ($720 to $3,000+ USD) depending on backend complexity.',
  },
  {
    q: 'Do you support USD, AUD, and INR billing with D-U-N-S® verification?',
    a: 'Yes. UFDevs LLC is officially Dun & Bradstreet (D-U-N-S®) registered, enabling compliant B2B contracting and milestone-based invoicing for startups in the United States, Australia, and India.',
  },
];

const USD_RATE = 84;

export default function PriceCalculator() {
  const [step, setStep] = useState(1);
  const [currency, setCurrency] = useState('INR');
  const [completedStages, setCompletedStages] = useState([]);
  const [neededStages, setNeededStages] = useState(['design', 'development', 'deployment']);
  const [complexity, setComplexity] = useState('medium');
  const [timeframe, setTimeframe] = useState('standard');
  const [platforms, setPlatforms] = useState(['web']);
  const [backend, setBackend] = useState('node');
  const [frontendFramework, setFrontendFramework] = useState('nextjs');
  const [industry, setIndustry] = useState('technology');
  const [openFaq, setOpenFaq] = useState(null);

  const toggleCompleted = (stageId) => {
    if (completedStages.includes(stageId)) {
      setCompletedStages(completedStages.filter((id) => id !== stageId));
    } else {
      setCompletedStages([...completedStages, stageId]);
      setNeededStages(neededStages.filter((id) => id !== stageId));
    }
  };

  const toggleNeeded = (stageId) => {
    if (neededStages.includes(stageId)) {
      setNeededStages(neededStages.filter((id) => id !== stageId));
    } else {
      setNeededStages([...neededStages, stageId]);
      setCompletedStages(completedStages.filter((id) => id !== stageId));
    }
  };

  const togglePlatform = (platformId) => {
    if (platformId === 'all') {
      setPlatforms(['all']);
    } else if (platforms.includes(platformId)) {
      const next = platforms.filter((id) => id !== platformId);
      setPlatforms(next.length > 0 ? next : ['web']);
    } else {
      setPlatforms([...platforms.filter((p) => p !== 'all'), platformId]);
    }
  };

  const { totalPrice, totalDays } = useMemo(() => {
    let basePrice = 0;
    let baseDays = 0;

    neededStages.forEach((stageId) => {
      if (!completedStages.includes(stageId)) {
        const opt = PRICING_STAGES.find((s) => s.id === stageId);
        if (opt) {
          basePrice += opt.basePrice;
          baseDays += opt.baseDays;
        }
      }
    });

    let platformMultiplier = 1;
    if (platforms.includes('all')) {
      platformMultiplier = PLATFORM_OPTIONS.find((p) => p.id === 'all')?.multiplier || 1.6;
    } else {
      platformMultiplier = platforms.length > 0 ? 1 : 0;
      platforms.forEach((pid, idx) => {
        if (idx > 0) {
          const opt = PLATFORM_OPTIONS.find((p) => p.id === pid);
          if (opt) platformMultiplier += opt.multiplier - 1;
        }
      });
    }

    const feMult = FRONTEND_OPTIONS.find((f) => f.id === frontendFramework)?.multiplier || 1;
    const beMult = BACKEND_OPTIONS.find((b) => b.id === backend)?.multiplier || 1;
    const indMult = INDUSTRY_OPTIONS.find((i) => i.id === industry)?.multiplier || 1;
    const compMult = COMPLEXITY_OPTIONS.find((c) => c.id === complexity)?.multiplier || 1;
    const tf = TIMEFRAME_OPTIONS.find((t) => t.id === timeframe) || TIMEFRAME_OPTIONS[0];

    const price = basePrice * platformMultiplier * feMult * beMult * indMult * compMult * tf.cost;
    const days = baseDays * platformMultiplier * compMult * tf.time;

    return {
      totalPrice: Math.round(price / 500) * 500,
      totalDays: Math.max(neededStages.length > 0 ? 5 : 0, Math.round(days)),
    };
  }, [completedStages, neededStages, platforms, frontendFramework, backend, industry, complexity, timeframe]);

  const formatMoney = (inrAmount) => {
    if (currency === 'USD') {
      const usd = Math.round(inrAmount / USD_RATE / 25) * 25;
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
      }).format(usd);
    }
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(inrAmount);
  };

  const handleWhatsAppSend = () => {
    const neededNames = neededStages
      .map((id) => PRICING_STAGES.find((s) => s.id === id)?.title)
      .filter(Boolean)
      .join(', ');
    const completedNames = completedStages
      .map((id) => PRICING_STAGES.find((s) => s.id === id)?.title)
      .filter(Boolean)
      .join(', ');
    const platformNames = platforms
      .map((id) => PLATFORM_OPTIONS.find((p) => p.id === id)?.label)
      .filter(Boolean)
      .join(', ');
    const feName = FRONTEND_OPTIONS.find((f) => f.id === frontendFramework)?.label;
    const beName = BACKEND_OPTIONS.find((b) => b.id === backend)?.label;
    const indName = INDUSTRY_OPTIONS.find((i) => i.id === industry)?.label;

    const message = `Hello UFDevs! I configured a project estimate on your Pricing Calculator:

*Estimated Budget*: ${formatMoney(totalPrice)} (${currency})
*Estimated Timeline*: ${totalDays} days (${timeframe === 'expedited' ? 'Expedited' : 'Standard'})
*Needed Stages*: ${neededNames || 'None selected'}
*Already Completed*: ${completedNames || 'None'}
*Platforms*: ${platformNames}
*Frontend / Mobile*: ${feName}
*Backend / AI*: ${beName}
*Industry*: ${indName}
*Complexity*: ${complexity.toUpperCase()}

Let's schedule an architecture call!`;

    window.open(`https://wa.me/917510060787?text=${encodeURIComponent(message)}`, '_blank');
  };

  const activeStepMeta = STEPS.find((s) => s.id === step) || STEPS[0];
  const progressPercent = (step / STEPS.length) * 100;

  return (
    <section className="py-14 sm:py-20 bg-black text-[#F5F5F7] border-t border-white/[0.06]" id="calculator">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full apple-glass text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-4">
              <FiZap className="w-3.5 h-3.5" /> Interactive Scope &amp; Cost Estimator
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-gradient-apple mb-3">
              Configure your build step by step.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed">
              One question at a time. Calibrated to competitive 2026 startup agency rates across the{' '}
              <strong className="text-zinc-200">US, Australia, and India</strong>.
            </p>
          </div>

          <div className="inline-flex items-center p-1 rounded-full apple-glass self-start md:self-auto shrink-0">
            {['INR', 'USD'].map((cur) => (
              <button
                key={cur}
                type="button"
                onClick={() => setCurrency(cur)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  currency === cur
                    ? 'bg-[#F5F5F7] text-black shadow'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cur === 'INR' ? '₹ INR' : '$ USD'}
              </button>
            ))}
          </div>
        </div>

        {/* Stepper Bar */}
        <div className="apple-bento rounded-3xl p-4 sm:p-5 mb-6">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {STEPS.map((s) => {
                const isCurrent = step === s.id;
                const isDone = step > s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStep(s.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                      isCurrent
                        ? 'bg-emerald-500 text-black'
                        : isDone
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        : 'bg-white/[0.04] text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span className="font-mono text-[10px]">0{s.id}</span>
                    <span>{s.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs shrink-0 pl-3 border-l border-white/[0.08]">
              <span className="text-zinc-400">Est:</span>
              <span className="font-semibold text-emerald-400">{formatMoney(totalPrice)}</span>
              <span className="text-zinc-500">• {totalDays}d</span>
            </div>
          </div>

          <div className="h-1 w-full bg-white/[0.06] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400"
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Single-Question Card */}
        <div className="apple-bento rounded-3xl p-6 sm:p-10 min-h-[380px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.22 }}
            >
              <div className="mb-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                  Step 0{step} of 0{STEPS.length}
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold text-white mt-1">
                  {activeStepMeta.title}
                </h3>
              </div>

              {/* STEP 1: Stages */}
              {step === 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {PRICING_STAGES.map((stage) => {
                    const Icon = stage.icon;
                    const isNeeded = neededStages.includes(stage.id);
                    const isCompleted = completedStages.includes(stage.id);
                    return (
                      <div
                        key={stage.id}
                        className={`rounded-2xl p-4 border transition-all flex flex-col justify-between ${
                          isNeeded
                            ? 'bg-emerald-500/10 border-emerald-500/40'
                            : isCompleted
                            ? 'bg-white/[0.03] border-white/15 opacity-75'
                            : 'bg-[#0d0d10] border-white/[0.07] hover:border-white/15'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2.5">
                            <Icon
                              className={`w-5 h-5 ${
                                isNeeded ? 'text-emerald-400' : 'text-zinc-400'
                              }`}
                            />
                            <span className="text-[11px] font-mono text-zinc-400">
                              ~{stage.baseDays}d
                            </span>
                          </div>
                          <h4 className="text-sm font-semibold text-white mb-1">{stage.title}</h4>
                          <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                            {stage.description}
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => toggleNeeded(stage.id)}
                            className={`py-1.5 px-2 rounded-xl text-[11px] font-semibold transition-all ${
                              isNeeded
                                ? 'bg-emerald-500 text-black'
                                : 'bg-white/[0.05] text-zinc-300 hover:bg-white/[0.1]'
                            }`}
                          >
                            {isNeeded ? '✓ Needed' : 'Include'}
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleCompleted(stage.id)}
                            className={`py-1.5 px-2 rounded-xl text-[11px] font-semibold transition-all ${
                              isCompleted
                                ? 'bg-white text-black'
                                : 'bg-white/[0.05] text-zinc-400 hover:bg-white/[0.1]'
                            }`}
                          >
                            {isCompleted ? '✓ Done' : 'Done'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* STEP 2: Platforms */}
              {step === 2 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {PLATFORM_OPTIONS.map((p) => {
                    const Icon = p.icon;
                    const active = platforms.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => togglePlatform(p.id)}
                        className={`p-5 rounded-2xl border text-left transition-all flex flex-col gap-2 ${
                          active
                            ? 'bg-emerald-500/15 border-emerald-500/50 text-white'
                            : 'bg-[#0d0d10] border-white/[0.07] text-zinc-400 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        <Icon
                          className={`w-6 h-6 ${active ? 'text-emerald-400' : 'text-zinc-500'}`}
                        />
                        <div className="text-base font-semibold text-white">{p.label}</div>
                        <div className="text-xs text-zinc-400">{p.desc}</div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* STEP 3: Frontend */}
              {step === 3 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {FRONTEND_OPTIONS.map((f) => {
                    const active = frontendFramework === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFrontendFramework(f.id)}
                        className={`p-5 rounded-2xl border text-left transition-all ${
                          active
                            ? 'bg-emerald-500/15 border-emerald-500/50 text-white'
                            : 'bg-[#0d0d10] border-white/[0.07] text-zinc-400 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        <div className="text-base font-semibold text-white mb-1">{f.label}</div>
                        <div className="text-xs text-zinc-400">{f.desc}</div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* STEP 4: Backend */}
              {step === 4 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {BACKEND_OPTIONS.map((b) => {
                    const active = backend === b.id;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBackend(b.id)}
                        className={`p-5 rounded-2xl border text-left transition-all ${
                          active
                            ? 'bg-emerald-500/15 border-emerald-500/50 text-white'
                            : 'bg-[#0d0d10] border-white/[0.07] text-zinc-400 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        <div className="text-base font-semibold text-white mb-1">{b.label}</div>
                        <div className="text-xs text-zinc-400">{b.desc}</div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* STEP 5: Industry */}
              {step === 5 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {INDUSTRY_OPTIONS.map((ind) => {
                    const Icon = ind.icon;
                    const active = industry === ind.id;
                    return (
                      <button
                        key={ind.id}
                        type="button"
                        onClick={() => setIndustry(ind.id)}
                        className={`flex items-center gap-3.5 p-5 rounded-2xl border text-left transition-all ${
                          active
                            ? 'bg-emerald-500/15 border-emerald-500/50 text-white'
                            : 'bg-[#0d0d10] border-white/[0.07] text-zinc-400 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        <Icon
                          className={`w-5 h-5 shrink-0 ${
                            active ? 'text-emerald-400' : 'text-zinc-500'
                          }`}
                        />
                        <span className="text-sm font-semibold">{ind.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* STEP 6: Scale & Speed */}
              {step === 6 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-3">
                      Scope Complexity
                    </h4>
                    <div className="space-y-2.5">
                      {COMPLEXITY_OPTIONS.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setComplexity(c.id)}
                          className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
                            complexity === c.id
                              ? 'bg-emerald-500/15 border-emerald-500/50 text-white'
                              : 'bg-[#0d0d10] border-white/[0.07] text-zinc-400 hover:text-white'
                          }`}
                        >
                          <div>
                            <div className="text-sm font-semibold">{c.label}</div>
                            <div className="text-xs text-zinc-400">{c.desc}</div>
                          </div>
                          <span className="text-xs font-mono text-emerald-400">
                            {c.multiplier}x
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-3">
                      Delivery Velocity
                    </h4>
                    <div className="space-y-2.5">
                      {TIMEFRAME_OPTIONS.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setTimeframe(t.id)}
                          className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
                            timeframe === t.id
                              ? 'bg-emerald-500/15 border-emerald-500/50 text-white'
                              : 'bg-[#0d0d10] border-white/[0.07] text-zinc-400 hover:text-white'
                          }`}
                        >
                          <div>
                            <div className="text-sm font-semibold">{t.label}</div>
                            <div className="text-xs text-zinc-400">{t.desc}</div>
                          </div>
                          <FiClock
                            className={`w-4 h-4 ${
                              timeframe === t.id ? 'text-emerald-400' : 'text-zinc-500'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 7: Final Quote */}
              {step === 7 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-6 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      <FiAward className="w-3.5 h-3.5" /> D-U-N-S® Verified Agency Quote
                    </div>
                    <div className="text-5xl sm:text-6xl font-semibold tracking-tight text-gradient-emerald">
                      {formatMoney(totalPrice)}
                    </div>
                    <div className="text-sm text-zinc-300 flex items-center gap-2">
                      <FiClock className="w-4 h-4 text-emerald-400" />
                      Estimated delivery: <strong className="text-white">{totalDays} days</strong>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button
                        type="button"
                        onClick={handleWhatsAppSend}
                        className="py-3.5 px-6 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                      >
                        <FaWhatsapp className="w-4 h-4" /> Send Spec via WhatsApp
                      </button>
                      <Link
                        href="/contact"
                        className="py-3.5 px-6 rounded-full bg-[#F5F5F7] hover:bg-white text-black font-semibold text-sm transition-all flex items-center justify-center gap-2"
                      >
                        Book Architecture Call <FiArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-6 rounded-2xl bg-[#0d0d10] border border-white/[0.08] p-5 space-y-2.5 text-xs">
                    <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">
                      Configuration Summary
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/[0.06]">
                      <span className="text-zinc-400">Stages Included</span>
                      <span className="text-white font-medium">{neededStages.length} of 5</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/[0.06]">
                      <span className="text-zinc-400">Platforms</span>
                      <span className="text-white font-medium capitalize">
                        {platforms.join(', ')}
                      </span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/[0.06]">
                      <span className="text-zinc-400">Frontend / Mobile</span>
                      <span className="text-white font-medium">
                        {FRONTEND_OPTIONS.find((f) => f.id === frontendFramework)?.label}
                      </span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/[0.06]">
                      <span className="text-zinc-400">Backend / AI</span>
                      <span className="text-white font-medium">
                        {BACKEND_OPTIONS.find((b) => b.id === backend)?.label}
                      </span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/[0.06]">
                      <span className="text-zinc-400">Industry</span>
                      <span className="text-white font-medium">
                        {INDUSTRY_OPTIONS.find((i) => i.id === industry)?.label}
                      </span>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <span className="text-zinc-400">Complexity &amp; Speed</span>
                      <span className="text-white font-medium capitalize">
                        {complexity} • {timeframe}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Wizard Navigation Footer */}
          <div className="flex items-center justify-between pt-8 mt-8 border-t border-white/[0.07]">
            <button
              type="button"
              onClick={() => (step === 1 ? null : setStep(step - 1))}
              disabled={step === 1}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full apple-glass text-xs sm:text-sm font-medium text-zinc-200 hover:bg-white/[0.1] disabled:opacity-35 disabled:pointer-events-none transition-all"
            >
              <FiArrowLeft className="w-4 h-4" /> Previous
            </button>

            {step < STEPS.length ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F5F5F7] hover:bg-white text-black text-xs sm:text-sm font-semibold transition-all"
              >
                {step === STEPS.length - 1 ? 'Reveal Estimate' : 'Next Step'}{' '}
                <FiArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full apple-glass text-xs sm:text-sm font-medium text-emerald-300 hover:bg-white/[0.1] transition-all"
              >
                <FiRotateCcw className="w-4 h-4" /> Reconfigure
              </button>
            )}
          </div>
        </div>

        {/* Collapsible AEO FAQ Accordion */}
        <div className="mt-14 pt-10 border-t border-white/[0.06]">
          <div className="mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Pricing &amp; Delivery FAQ
            </span>
            <h3 className="text-xl sm:text-2xl font-semibold text-white mt-1">
              Transparent answers for startup founders
            </h3>
          </div>
          <div className="space-y-3">
            {CALCULATOR_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="apple-bento rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-semibold text-white">{item.q}</span>
                    <FiChevronDown
                      className={`w-4 h-4 text-emerald-400 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
