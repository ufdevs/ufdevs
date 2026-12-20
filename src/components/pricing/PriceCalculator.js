"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiArrowLeft, FiArrowRight, FiCheck, FiChevronDown, FiRotateCcw } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { formatMoney } from '../../lib/money';

const MIN_PROJECT_INR = 30000;

const PLATFORMS = [
  { id: 'web', label: 'Web app', desc: 'Next.js or React, responsive', multiplier: 1.0 },
  { id: 'android', label: 'Android app', desc: 'Google Play release', multiplier: 1.15 },
  { id: 'ios', label: 'iOS app', desc: 'Apple App Store release', multiplier: 1.25 },
  { id: 'tv', label: 'OTT or TV app', desc: 'Streaming and smart TV', multiplier: 1.4 },
];

const FRONTENDS = [
  { id: 'nextjs', label: 'Next.js', desc: 'Server rendering for SEO and AEO', multiplier: 1.15 },
  { id: 'react', label: 'React', desc: 'Interactive dashboards and SaaS', multiplier: 1.05 },
  { id: 'flutter', label: 'Flutter', desc: 'One codebase for Android and iOS', multiplier: 1.3 },
  { id: 'reactnative', label: 'React Native', desc: 'JavaScript native apps', multiplier: 1.35 },
  { id: 'angular', label: 'Angular', desc: 'Structured enterprise frontend', multiplier: 1.15 },
  { id: 'html', label: 'Static landing pages', desc: 'Fast marketing pages', multiplier: 0.85 },
];

const BACKENDS = [
  { id: 'node', label: 'Node.js', desc: 'REST and WebSocket APIs', multiplier: 1.1 },
  { id: 'python', label: 'Python', desc: 'Django or FastAPI, data and ML', multiplier: 1.25 },
  { id: 'both', label: 'Node.js plus Python AI', desc: 'LLM, RAG and agent pipelines', multiplier: 1.45 },
  { id: 'firebase', label: 'Firebase or Supabase', desc: 'Serverless auth and realtime data', multiplier: 1.0 },
  { id: 'fhir', label: 'HL7 FHIR, encrypted', desc: 'Clinical data, end-to-end encryption', multiplier: 1.55 },
  { id: 'none', label: 'No backend', desc: 'Static, CMS or third-party APIs', multiplier: 0.8 },
];

const INDUSTRIES = [
  { id: 'technology', label: 'SaaS and GenAI', multiplier: 1.05 },
  { id: 'logistics', label: 'Logistics and fleet', multiplier: 1.15 },
  { id: 'healthcare', label: 'Healthcare (FHIR)', multiplier: 1.25 },
  { id: 'finance', label: 'FinTech', multiplier: 1.3 },
  { id: 'ecommerce', label: 'E-commerce and food', multiplier: 1.1 },
  { id: 'social', label: 'Social and dating', multiplier: 1.15 },
];

const SCOPES = [
  { id: 'simple', label: 'Lean MVP', desc: 'Core workflow only, fast launch', multiplier: 0.65, floor: 30000 },
  { id: 'medium', label: 'Growth product', desc: 'Auth, payments, admin and analytics', multiplier: 1.0, floor: 75000 },
  { id: 'complex', label: 'Enterprise or AI platform', desc: 'Multi-tenant, AI agents, strict security', multiplier: 1.45, floor: 500000 },
];

const STAGES = [
  { id: 'idea', label: 'Discovery and architecture', desc: 'Schema, user flows, roadmap', basePrice: 6000, baseDays: 3 },
  { id: 'design', label: 'UI and UX design', desc: 'Figma screens and design tokens', basePrice: 10000, baseDays: 5 },
  { id: 'development', label: 'Engineering', desc: 'Frontend, apps, APIs and AI features', basePrice: 26000, baseDays: 18 },
  { id: 'deployment', label: 'QA, cloud and store launch', desc: 'CI/CD, hosting, store submission', basePrice: 10000, baseDays: 6 },
  { id: 'growth', label: 'SEO, AEO and GEO setup', desc: 'Schema, llms.txt, Core Web Vitals', basePrice: 8000, baseDays: 4 },
];

const SPEEDS = [
  { id: 'standard', label: 'Standard', desc: 'Balanced pace with full QA', cost: 1.0, time: 1.0 },
  { id: 'expedited', label: 'Expedited', desc: 'Dedicated squad, about 30% faster', cost: 1.25, time: 0.7 },
];

const STEPS = [
  { key: 'platforms', short: 'Platforms', question: 'Where will your product launch?', hint: 'Choose every platform you need.', multi: true, options: PLATFORMS },
  { key: 'frontend', short: 'Frontend', question: 'Which frontend or mobile framework?', hint: 'Not sure? Next.js for web, Flutter for both app stores.', options: FRONTENDS },
  { key: 'backend', short: 'Backend', question: 'What should power it behind the scenes?', options: BACKENDS },
  { key: 'industry', short: 'Industry', question: 'Which industry are you building for?', options: INDUSTRIES },
  { key: 'scope', short: 'Scope', question: 'How big is the first release?', options: SCOPES },
  { key: 'stages', short: 'Stages', question: 'Which stages do you need from us?', hint: 'Skip anything you already have, such as finished designs.', multi: true, options: STAGES },
  { key: 'speed', short: 'Speed', question: 'How fast do you need it?', options: SPEEDS },
];

const DEFAULTS = {
  platforms: ['web'],
  frontend: 'nextjs',
  backend: 'node',
  industry: 'technology',
  scope: 'medium',
  stages: ['design', 'development', 'deployment'],
  speed: 'standard',
};

const FAQS = [
  {
    q: 'How accurate is this estimate?',
    a: 'It uses the same stage costs and multipliers we quote from. It gives you a range; the fixed price is agreed in writing after a short scoping call.',
  },
  {
    q: 'What is the smallest project you take on?',
    a: 'Lean MVPs start at ₹30,000 (~$360 USD). Growth products with Android and iOS apps, payments and admin typically land between ₹75,000 and ₹5,00,000.',
  },
  {
    q: 'Can you invoice in USD for US and Australian startups?',
    a: 'Yes. UFDevs LLC is D-U-N-S® registered and invoices by milestone in INR or USD.',
  },
];

const roundTo = (n, step) => Math.round(n / step) * step;

const computeEstimate = (a) => {
  const stages = STAGES.filter((s) => a.stages.includes(s.id));
  const basePrice = stages.reduce((sum, s) => sum + s.basePrice, 0);
  const baseDays = stages.reduce((sum, s) => sum + s.baseDays, 0);

  const platformMultiplier = a.platforms.reduce((m, id, idx) => {
    if (idx === 0) return 1;
    const p = PLATFORMS.find((x) => x.id === id);
    return m + (p ? p.multiplier - 1 : 0);
  }, 1);

  const pick = (list, id) => list.find((x) => x.id === id) || list[0];
  const speed = pick(SPEEDS, a.speed);
  const scope = pick(SCOPES, a.scope);

  const raw =
    basePrice *
    platformMultiplier *
    pick(FRONTENDS, a.frontend).multiplier *
    pick(BACKENDS, a.backend).multiplier *
    pick(INDUSTRIES, a.industry).multiplier *
    scope.multiplier *
    speed.cost;

  const floor = Math.max(MIN_PROJECT_INR, scope.floor);
  const mid = Math.max(floor, raw);
  return {
    low: Math.max(floor, roundTo(mid * 0.9, 1000)),
    high: roundTo(mid * 1.15, 1000),
    days: stages.length ? Math.max(7, Math.round(baseDays * platformMultiplier * scope.multiplier * speed.time)) : 0,
  };
};

const labelFor = (step, value) => {
  const opts = step.options;
  if (Array.isArray(value)) return value.map((v) => opts.find((o) => o.id === v)?.label).filter(Boolean).join(', ') || 'None';
  return opts.find((o) => o.id === value)?.label;
};

const CurrencyToggle = ({ currency, setCurrency }) => (
  <div role="group" aria-label="Currency" className="inline-flex rounded-lg border border-white/10 p-0.5">
    {['INR', 'USD'].map((c) => (
      <button
        key={c}
        type="button"
        aria-pressed={currency === c}
        onClick={() => setCurrency(c)}
        className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
          currency === c ? 'bg-ink text-obsidian-950' : 'text-ink-muted hover:text-ink'
        }`}
      >
        {c === 'INR' ? '₹ INR' : '$ USD'}
      </button>
    ))}
  </div>
);

const OptionList = ({ step, value, onChange }) => {
  const multi = step.multi;
  const selected = (id) => (multi ? value.includes(id) : value === id);
  return (
    <div className={`grid gap-2.5 ${step.options.length > 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
      {step.options.map((opt) => {
        const isOn = selected(opt.id);
        return (
          <label
            key={opt.id}
            className={`relative flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
              isOn ? 'border-signal/70 bg-signal/[0.06]' : 'border-white/10 hover:border-white/25'
            }`}
          >
            <input
              type={multi ? 'checkbox' : 'radio'}
              name={step.key}
              value={opt.id}
              checked={isOn}
              onChange={() => onChange(opt.id)}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal ${
                multi ? 'rounded-md' : 'rounded-full'
              } ${isOn ? 'border-signal bg-signal text-signal-ink' : 'border-white/30'}`}
            >
              {isOn && <FiCheck className="h-3.5 w-3.5" />}
            </span>
            <span>
              <span className="block text-[0.9375rem] font-medium text-ink">{opt.label}</span>
              {opt.desc && <span className="mt-0.5 block text-sm text-ink-muted">{opt.desc}</span>}
            </span>
          </label>
        );
      })}
    </div>
  );
};

export default function PriceCalculator({ headingLevel = 'h2' }) {
  const Heading = headingLevel;
  const [stepIndex, setStepIndex] = useState(0);
  const [currency, setCurrency] = useState('INR');
  const [answers, setAnswers] = useState(DEFAULTS);
  const [openFaq, setOpenFaq] = useState(null);
  const [error, setError] = useState('');
  const legendRef = useRef(null);
  const navigated = useRef(false);
  const reduceMotion = useReducedMotion();

  const isResult = stepIndex === STEPS.length;
  const step = STEPS[stepIndex];
  const estimate = useMemo(() => computeEstimate(answers), [answers]);
  const rangeText = `${formatMoney(estimate.low, currency)} – ${formatMoney(estimate.high, currency).replace('~', '')}`;

  useEffect(() => {
    if (navigated.current) legendRef.current?.focus({ preventScroll: true });
  }, [stepIndex]);

  const go = (i) => {
    navigated.current = true;
    setError('');
    setStepIndex(i);
  };

  const onChange = (id) => {
    setError('');
    setAnswers((prev) => {
      if (!step.multi) return { ...prev, [step.key]: id };
      const list = prev[step.key];
      return { ...prev, [step.key]: list.includes(id) ? list.filter((x) => x !== id) : [...list, id] };
    });
  };

  const next = () => {
    if (step.multi && answers[step.key].length === 0) {
      setError(step.key === 'platforms' ? 'Choose at least one platform.' : 'Choose at least one stage.');
      return;
    }
    go(stepIndex + 1);
  };

  const whatsappHref = useMemo(() => {
    const lines = STEPS.map((s) => `*${s.short}*: ${labelFor(s, answers[s.key])}`).join('\n');
    const msg = `Hello UFDevs, I used the project cost calculator.\n\n*Estimate*: ${rangeText} (${currency})\n*Timeline*: about ${estimate.days} days\n${lines}\n\nCan we book a scoping call?`;
    return `https://wa.me/917510060787?text=${encodeURIComponent(msg)}`;
  }, [answers, currency, estimate.days, rangeText]);

  const motionProps = reduceMotion
    ? {}
    : { initial: { opacity: 0, x: 14 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -14 }, transition: { duration: 0.2 } };

  return (
    <section id="calculator" aria-labelledby="calculator-title" className="py-16 sm:py-24 scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Heading id="calculator-title" className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
              Estimate your project, one question at a time.
            </Heading>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-ink-muted">
              Seven questions, about a minute. You get a price range and a timeline you can send us.
            </p>
          </div>
          <CurrencyToggle currency={currency} setCurrency={setCurrency} />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-2xl border border-white/10 bg-obsidian-850">
            {/* Progress */}
            <div className="border-b border-white/[0.08] px-5 py-4 sm:px-7">
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-ink-muted">
                  {isResult ? 'Your estimate' : `Question ${stepIndex + 1} of ${STEPS.length}`}
                </span>
                <span className="font-semibold text-ink lg:hidden" aria-hidden="true">
                  {rangeText}
                </span>
              </div>
              <div
                className="mt-3 h-1 rounded-full bg-obsidian-700"
                role="progressbar"
                aria-label="Calculator progress"
                aria-valuemin={0}
                aria-valuemax={STEPS.length}
                aria-valuenow={stepIndex}
              >
                <div
                  className="h-full rounded-full bg-signal transition-[width] duration-300"
                  style={{ width: `${(stepIndex / STEPS.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="min-h-[420px] px-5 py-7 sm:px-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={stepIndex} {...motionProps}>
                  {!isResult ? (
                    <fieldset>
                      <legend
                        ref={legendRef}
                        tabIndex={-1}
                        className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink outline-none"
                      >
                        {step.question}
                      </legend>
                      {step.hint && <p className="mt-2 text-sm text-ink-muted">{step.hint}</p>}
                      <div className="mt-6">
                        <OptionList step={step} value={answers[step.key]} onChange={onChange} />
                      </div>
                      {error && (
                        <p role="alert" className="mt-4 text-sm font-medium text-[#FCA5A5]">
                          {error}
                        </p>
                      )}
                    </fieldset>
                  ) : (
                    <div>
                      <h3 ref={legendRef} tabIndex={-1} className="text-sm text-ink-muted outline-none">
                        Estimated range
                      </h3>
                      <p className="mt-2 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-ink" aria-live="polite">
                        {rangeText}
                      </p>
                      <p className="mt-3 text-base text-ink-muted">
                        About <strong className="font-semibold text-ink">{estimate.days} days</strong> of delivery at{' '}
                        {labelFor(STEPS[6], answers.speed).toLowerCase()} pace. The fixed quote is agreed after a scoping call.
                      </p>
                      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Link href="/contact" className="btn btn-primary">
                          Book a scoping call
                        </Link>
                        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
                          <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                          Send this estimate on WhatsApp
                        </a>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] px-5 py-4 sm:px-7">
              <button
                type="button"
                onClick={() => go(Math.max(0, stepIndex - 1))}
                disabled={stepIndex === 0}
                className="btn btn-quiet disabled:opacity-40 disabled:pointer-events-none"
              >
                <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </button>
              {isResult ? (
                <button
                  type="button"
                  onClick={() => {
                    setAnswers(DEFAULTS);
                    go(0);
                  }}
                  className="btn btn-quiet"
                >
                  <FiRotateCcw className="h-4 w-4" aria-hidden="true" />
                  Start over
                </button>
              ) : (
                <button type="button" onClick={next} className="btn bg-ink text-obsidian-950 hover:bg-white">
                  {stepIndex === STEPS.length - 1 ? 'See estimate' : 'Next'}
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Running summary */}
          <aside aria-label="Your answers" className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 rounded-2xl border border-white/10 p-5 sm:p-6">
              <p className="text-sm text-ink-muted">Running estimate</p>
              <p className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink">{rangeText}</p>
              <p className="mt-1 text-sm text-ink-muted">About {estimate.days} days</p>
              <ol className="mt-5 divide-y divide-white/[0.06] border-t border-white/[0.08]">
                {STEPS.map((s, i) => (
                  <li key={s.key}>
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-current={i === stepIndex ? 'step' : undefined}
                      className="flex w-full items-start justify-between gap-4 py-2.5 text-left text-sm"
                    >
                      <span className={i === stepIndex ? 'text-signal' : 'text-ink-muted'}>{s.short}</span>
                      <span className="text-right text-ink">{labelFor(s, answers[s.key])}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>

        <div className="mt-16 max-w-3xl">
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink">Pricing questions</h3>
          <ul className="mt-4 border-t border-white/[0.08]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <li key={item.q} className="border-b border-white/[0.08]">
                  <h4>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`calc-faq-${idx}`}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-base text-ink"
                    >
                      {item.q}
                      <FiChevronDown
                        className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </h4>
                  <div id={`calc-faq-${idx}`} hidden={!isOpen} className="pb-5 text-[0.9375rem] leading-relaxed text-ink-muted">
                    {item.a}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
