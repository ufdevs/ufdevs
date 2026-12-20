"use client";

import { useState } from 'react';
import Link from 'next/link';
import { FiCheckCircle, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { PRICING_TIERS } from '../../data/portfolioData';
import { formatINR, formatUSD } from '../../lib/money';

const SERVICES = [
  'Next.js web platform',
  'Flutter Android and iOS apps',
  'GenAI and LLM features',
  'Python or Node.js backend',
  'HL7 FHIR healthcare',
  'SEO, AEO and GEO',
];

const REGIONS = ['United States', 'Australia', 'India', 'Other'];

const BUDGETS = [
  ...PRICING_TIERS.map((t) =>
    t.inrTo
      ? `${formatINR(t.inrFrom)} – ${formatINR(t.inrTo)} (~${formatUSD(t.inrFrom)} – ${formatUSD(t.inrTo)})`
      : `${formatINR(t.inrFrom)}+ (~${formatUSD(t.inrFrom)}+)`
  ),
  'Not sure yet',
];

const EMPTY = { name: '', email: '', phone: '', region: 'United States', budget: BUDGETS[0], message: '', services: [] };

const inputClass =
  'mt-2 block w-full rounded-xl border border-white/15 bg-obsidian-900 px-4 py-3 text-[0.9375rem] text-ink placeholder:text-[#7d8698] transition-colors hover:border-white/25 focus:border-signal focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal aria-[invalid=true]:border-[#F87171]';

const buildWhatsappHref = (f) => {
  const msg = `Hello UFDevs, I'd like to discuss a project.

*Name*: ${f.name}
*Email*: ${f.email || 'Not provided'}
*Phone*: ${f.phone || 'Not provided'}
*Region*: ${f.region}
*Budget*: ${f.budget}
*Needs*: ${f.services.join(', ') || 'Not specified'}

${f.message}`;
  return `https://wa.me/917510060787?text=${encodeURIComponent(msg)}`;
};

const ContactForm = ({ headingLevel = 'h2' }) => {
  const Heading = headingLevel;
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const set = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }));
  };

  const toggleService = (s) =>
    setForm((f) => ({ ...f, services: f.services.includes(s) ? f.services.filter((x) => x !== s) : [...f.services, s] }));

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (form.message.trim().length < 10) next.message = 'Tell us a little about the project (at least 10 characters).';
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`contact-${Object.keys(next)[0]}`)?.focus();
      return false;
    }
    return true;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          subject: `Project inquiry (${form.region})`,
          message: `Region: ${form.region}\nBudget: ${form.budget}\nNeeds: ${form.services.join(', ') || 'Not specified'}\n\n${form.message}`,
          services: form.services,
        }),
      });
      if (!res.ok) throw new Error('send failed');
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const fieldError = (name) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-[#FCA5A5]">
        {errors[name]}
      </p>
    ) : null;

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-white/[0.07] py-20 sm:py-28 scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Heading id="contact-title" className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
            Tell us what you&apos;re building.
          </Heading>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Your brief goes straight to Ramesh Vishwakarma. Prefer a number first?{' '}
            <Link href="/pricing-calculator" className="link-quiet">
              Estimate your project
            </Link>
            .
          </p>

          <ul className="mt-10 space-y-5 text-[0.9375rem]">
            <li className="flex gap-3">
              <FiMail className="mt-1 h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
              <a href="mailto:ufdevsllc@gmail.com" className="link-quiet break-all">
                ufdevsllc@gmail.com
              </a>
            </li>
            <li className="flex gap-3">
              <FiPhone className="mt-1 h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
              <span>
                <a href="tel:+917510060787" className="link-quiet">
                  +91 75100 60787
                </a>
                <span className="block text-sm text-ink-muted">Phone and WhatsApp</span>
              </span>
            </li>
            <li className="flex gap-3">
              <FiMapPin className="mt-1 h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
              <address className="not-italic text-ink-muted">Vasai West, Mumbai, Maharashtra 401202, India</address>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-8">
          {status === 'sent' ? (
            <div role="status" className="rounded-2xl border border-white/10 bg-obsidian-850 p-8 sm:p-12">
              <FiCheckCircle className="h-8 w-8 text-signal" aria-hidden="true" />
              <h3 className="mt-5 font-display text-2xl sm:text-3xl font-semibold text-ink">Brief received.</h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-ink-muted">
                It was delivered to ufdevsllc@gmail.com. We&apos;ll reply to {form.email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm(EMPTY);
                  setStatus('idle');
                }}
                className="btn btn-quiet mt-8"
              >
                Send another brief
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="rounded-2xl border border-white/10 bg-obsidian-850 p-5 sm:p-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="text-sm font-medium text-ink">
                    Name <span className="text-ink-muted">(required)</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={set}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={inputClass}
                  />
                  {fieldError('name')}
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-sm font-medium text-ink">
                    Work email <span className="text-ink-muted">(required)</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={form.email}
                    onChange={set}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={inputClass}
                  />
                  {fieldError('email')}
                </div>
                <div>
                  <label htmlFor="contact-phone" className="text-sm font-medium text-ink">
                    Phone or WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={set}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-region" className="text-sm font-medium text-ink">
                    Market
                  </label>
                  <select id="contact-region" name="region" value={form.region} onChange={set} className={inputClass}>
                    {REGIONS.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-budget" className="text-sm font-medium text-ink">
                    Budget
                  </label>
                  <select id="contact-budget" name="budget" value={form.budget} onChange={set} className={inputClass}>
                    {BUDGETS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <fieldset className="mt-6">
                <legend className="text-sm font-medium text-ink">What do you need?</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SERVICES.map((s) => {
                    const on = form.services.includes(s);
                    return (
                      <label
                        key={s}
                        className={`cursor-pointer rounded-lg border px-3 py-2 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal ${
                          on ? 'border-signal bg-signal/10 text-ink' : 'border-white/15 text-ink-muted hover:text-ink'
                        }`}
                      >
                        <input type="checkbox" className="sr-only" checked={on} onChange={() => toggleService(s)} />
                        {s}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-6">
                <label htmlFor="contact-message" className="text-sm font-medium text-ink">
                  Project details <span className="text-ink-muted">(required)</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={set}
                  placeholder="Goals, target launch date, links to anything that exists today"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={inputClass}
                />
                {fieldError('message')}
              </div>

              {status === 'failed' && (
                <div role="alert" className="mt-5 rounded-xl border border-[#F87171]/40 bg-[#F87171]/[0.08] px-4 py-3 text-sm text-ink">
                  Email delivery failed. Your brief is still here; send it on WhatsApp instead, or email
                  ufdevsllc@gmail.com.
                </div>
              )}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button type="submit" disabled={status === 'sending'} className="btn btn-primary disabled:opacity-60">
                  {status === 'sending' ? 'Sending…' : 'Send brief'}
                </button>
                <a
                  href={buildWhatsappHref(form)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-quiet"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  Send on WhatsApp instead
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
