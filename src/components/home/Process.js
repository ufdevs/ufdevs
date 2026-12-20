"use client";

import { useId, useState } from 'react';
import { FiArrowUpRight, FiCheck } from 'react-icons/fi';

const DISCOVERY = [
  { label: 'Scope call', text: 'A direct call with Ramesh to pin down users, the core workflow and what launch means.' },
  { label: 'Architecture', text: 'Database schema, user flows, roles and the integrations the product depends on.' },
  { label: 'Written plan', text: 'A technical roadmap with milestones and a fixed quote you can take to co-founders.' },
];

const SPECS = [
  {
    id: 'second-innings',
    tab: 'Second Innings',
    lines: [
      ['project', 'Second Innings: Date Again'],
      ['market', 'United States'],
      ['platforms', 'android, ios'],
      ['mobile', 'Flutter'],
      ['backend', 'Python services'],
      ['ai', 'astrology compatibility'],
      ['users', '10,000+ MAU'],
    ],
  },
  {
    id: 'clox',
    tab: 'CLOX',
    lines: [
      ['project', 'CLOX freight marketplace'],
      ['market', 'Australia'],
      ['scope', 'core backend'],
      ['roles', 'senders, operators, admins'],
      ['lifecycle', 'posted → booked → in transit → delivered'],
      ['payments', 'protected payment (planned)'],
      ['mobile', 'android, ios (in progress)'],
    ],
  },
  {
    id: 'invipride',
    tab: 'InvipRide',
    lines: [
      ['project', 'InvipRide vehicle rental'],
      ['market', 'Mumbai and Vasai-Virar'],
      ['web', 'Next.js / React'],
      ['backend', 'Node.js'],
      ['features', 'live fleet availability, KYC'],
      ['growth', 'local SEO'],
      ['users', '1,000+ MAU'],
    ],
  },
];

const CHECKLIST = [
  { id: 'play', label: 'Google Play listing and release', href: 'https://play.google.com/store/apps/developer?id=Ufdevs+LLC&hl=en_IN', proof: 'Ufdevs LLC on Google Play' },
  { id: 'appstore', label: 'Apple App Store submission', href: 'https://apps.apple.com/us/app/second-innings-date-again/id6745391445', proof: 'Second Innings on the App Store' },
  { id: 'schema', label: 'JSON-LD for organisation, apps and FAQs', href: null, proof: null },
  { id: 'llms', label: 'llms.txt for AI search engines', href: '/llms.txt', proof: 'This site’s llms.txt' },
  { id: 'sitemap', label: 'sitemap.xml submitted to Search Console', href: '/sitemap.xml', proof: 'This site’s sitemap' },
  { id: 'cwv', label: 'Core Web Vitals checked on a real phone', href: null, proof: null },
];

const SpecPreview = () => {
  const [active, setActive] = useState(SPECS[0].id);
  const baseId = useId();
  const spec = SPECS.find((s) => s.id === active);

  const onKeyDown = (e, index) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (index + (e.key === 'ArrowRight' ? 1 : SPECS.length - 1)) % SPECS.length;
    setActive(SPECS[next].id);
    document.getElementById(`${baseId}-tab-${SPECS[next].id}`)?.focus();
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-obsidian-950">
      <div role="tablist" aria-label="Example build specs" className="flex overflow-x-auto no-scrollbar border-b border-white/[0.08]">
        {SPECS.map((s, i) => {
          const selected = s.id === active;
          return (
            <button
              key={s.id}
              id={`${baseId}-tab-${s.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(s.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`shrink-0 px-4 py-3 text-sm transition-colors border-b-2 -mb-px ${
                selected ? 'border-signal text-ink' : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              {s.tab}
            </button>
          );
        })}
      </div>
      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="p-5 font-mono text-[0.8125rem] leading-7"
      >
        <p className="text-ink-subtle"># spec.yml</p>
        <dl>
          {spec.lines.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-2">
              <dt className="text-ink-subtle">{k}:</dt>
              <dd className="text-ink break-words">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

const LaunchChecklist = () => {
  const [done, setDone] = useState([]);
  const toggle = (id) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  const pct = Math.round((done.length / CHECKLIST.length) * 100);

  return (
    <div className="rounded-2xl border border-white/10 bg-obsidian-850 p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-sm font-semibold text-ink">Launch checklist</p>
        <p className="text-sm text-ink-muted" aria-live="polite">
          {done.length} of {CHECKLIST.length} done
        </p>
      </div>
      <div className="mt-3 h-1 rounded-full bg-obsidian-700" aria-hidden="true">
        <div className="h-full rounded-full bg-signal transition-[width] duration-300" style={{ width: `${pct}%` }} />
      </div>
      <ul className="mt-4 divide-y divide-white/[0.06]">
        {CHECKLIST.map((item) => {
          const checked = done.includes(item.id);
          return (
            <li key={item.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
              <label className="flex cursor-pointer items-center gap-3 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(item.id)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal ${
                    checked ? 'border-signal bg-signal text-signal-ink' : 'border-white/25'
                  }`}
                >
                  {checked && <FiCheck className="h-3.5 w-3.5" />}
                </span>
                <span className={checked ? 'text-ink-muted line-through decoration-white/30' : ''}>{item.label}</span>
              </label>
              {item.href && (
                <a
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="ml-8 inline-flex items-center gap-1 text-xs text-ink-muted hover:text-ink sm:ml-0"
                >
                  {item.proof}
                  <FiArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const StepHeading = ({ n, title }) => (
  <div className="flex items-baseline gap-4">
    <span aria-hidden="true" className="font-display text-5xl sm:text-6xl font-semibold leading-none text-obsidian-600">
      {n}
    </span>
    <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
      <span className="sr-only">Step {Number(n)}: </span>
      {title}
    </h3>
  </div>
);

const Process = () => (
  <section id="process" aria-labelledby="process-title" className="py-20 sm:py-28">
    <div className="container mx-auto px-4 sm:px-6">
      <div className="max-w-2xl">
        <h2 id="process-title" className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
          From idea to launch in three steps.
        </h2>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-ink-muted">
          The same founder-led team scopes, builds and ships. No hand-offs between agencies.
        </p>
      </div>

      {/* Step 1: editorial timeline */}
      <article className="mt-16 grid grid-cols-1 gap-10 border-t border-white/[0.08] pt-10 lg:grid-cols-12" data-reveal>
        <div className="lg:col-span-5">
          <StepHeading n="01" title="Discovery and architecture" />
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted">
            We decide what to build before writing code. The calculator&apos;s baseline for this stage is about
            three working days.
          </p>
        </div>
        <ol className="lg:col-span-7 relative border-l border-white/[0.12] ml-2 space-y-8">
          {DISCOVERY.map((d) => (
            <li key={d.label} className="relative pl-7">
              <span aria-hidden="true" className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border border-white/40 bg-obsidian-950" />
              <p className="text-base font-semibold text-ink">{d.label}</p>
              <p className="mt-1 max-w-lg text-[0.9375rem] leading-relaxed text-ink-muted">{d.text}</p>
            </li>
          ))}
        </ol>
      </article>

      {/* Step 2: split spec preview */}
      <article className="mt-20 grid grid-cols-1 items-center gap-10 border-t border-white/[0.08] pt-10 lg:grid-cols-12" data-reveal>
        <div className="lg:col-span-5">
          <StepHeading n="02" title="Full-stack and AI build" />
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted">
            Next.js for the web, Flutter or React Native for Android and iOS, Node.js or Python behind them,
            and LLM features where they earn their place. Each spec on the right is from a shipped project.
          </p>
        </div>
        <div className="lg:col-span-7">
          <SpecPreview />
        </div>
      </article>

      {/* Step 3: live deliverable checklist */}
      <article className="mt-20 grid grid-cols-1 items-start gap-10 border-t border-white/[0.08] pt-10 lg:grid-cols-12" data-reveal>
        <div className="lg:col-span-5 lg:order-2 lg:pl-6">
          <StepHeading n="03" title="Store and SEO/AEO launch" />
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted">
            Launch covers the stores, search engines and AI answer engines. The links open the same deliverables
            for our own apps and this site.
          </p>
        </div>
        <div className="lg:col-span-7 lg:order-1">
          <LaunchChecklist />
        </div>
      </article>
    </div>
  </section>
);

export default Process;
