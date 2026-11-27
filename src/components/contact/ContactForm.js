"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  FiSend,
  FiPhone,
  FiMail,
  FiMapPin,
  FiCheckCircle,
  FiArrowUpRight,
  FiShield,
  FiClock,
  FiGlobe,
} from 'react-icons/fi';
import { FaWhatsapp, FaLinkedinIn, FaGithub, FaInstagram } from 'react-icons/fa';

const SERVICE_OPTIONS = [
  'Next.js Web & SEO/AEO',
  'Flutter iOS & Android',
  'GenAI & LLM Agents',
  'Python / Node.js Backend',
  'HL7 FHIR Healthcare',
  'E-Commerce / Logistics',
];

const BUDGET_OPTIONS = [
  '₹30K – ₹1L ($500 – $1.5K)',
  '₹1L – ₹4L ($1.5K – $5K)',
  '₹4L+ ($5K+ Enterprise)',
];

const REGION_OPTIONS = ['United States', 'Australia', 'India', 'Global / Other'];

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    region: 'United States',
    budget: BUDGET_OPTIONS[1],
    message: '',
    services: [],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitMode, setSubmitMode] = useState('whatsapp');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleServiceToggle = (service) => {
    setFormData((prev) => {
      const exists = prev.services.includes(service);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((s) => s !== service)
          : [...prev.services, service],
      };
    });
  };

  const handleDirectSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in your name, email, and project details.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject || `Project Inquiry (${formData.region})`,
          message: `Region: ${formData.region}\nBudget: ${formData.budget}\nServices: ${formData.services.join(', ') || 'General'}\n\n${formData.message}`,
          services: formData.services,
        }),
      });

      if (!res.ok) {
        throw new Error('Email service unavailable, opening WhatsApp fallback.');
      }

      setSubmitMode('email');
      setIsSubmitted(true);
    } catch {
      handleWhatsAppLaunch();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppLaunch = () => {
    if (!formData.name || !formData.message) {
      setError('Please enter your name and a brief project summary first.');
      return;
    }
    setError('');

    const message = `Hello UFDevs! I'd like to discuss a project:

*Name*: ${formData.name}
*Email*: ${formData.email || 'Not provided'}
*Phone*: ${formData.phone || 'Not provided'}
*Region*: ${formData.region}
*Budget*: ${formData.budget}
*Services*: ${formData.services.join(', ') || 'Full-Stack / Custom'}
*Subject*: ${formData.subject || 'New Project'}

*Details*: ${formData.message}`;

    window.open(`https://wa.me/917510060787?text=${encodeURIComponent(message)}`, '_blank');
    setSubmitMode('whatsapp');
    setIsSubmitted(true);
  };

  return (
    <section className="py-20 sm:py-28 bg-black border-t border-white/[0.06]" id="contact">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-3">
            Start a Build
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-gradient-apple mb-4">
            Ship with IIT Patna precision.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Direct engineering consultation with{' '}
            <strong className="text-zinc-200">Ramesh Vishwakarma</strong> and the UFDevs LLC
            team. Typical response time is under 4 hours across US, Australian, and Indian time zones.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 4 Columns: Authority & Direct Channels Bento */}
          <div className="lg:col-span-4 space-y-4">
            <div className="apple-bento rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 mb-4">
                  <FiShield className="w-3 h-3" /> D-U-N-S® Registered LLC
                </span>
                <h3 className="text-xl font-semibold text-white">Direct Channels</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Enterprise contracting ready for US, AU &amp; IN startups.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <a
                  href="tel:+917510060787"
                  className="flex items-start gap-3.5 p-3 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-emerald-500/40 transition-all group"
                >
                  <FiPhone className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-zinc-400">Phone &amp; WhatsApp</div>
                    <div className="text-white font-medium group-hover:text-emerald-300 transition-colors">
                      +91 751 006 0787
                    </div>
                  </div>
                </a>

                <a
                  href="mailto:ufdevsllc@gmail.com"
                  className="flex items-start gap-3.5 p-3 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-emerald-500/40 transition-all group"
                >
                  <FiMail className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-zinc-400">Business Email</div>
                    <div className="text-white font-medium group-hover:text-emerald-300 transition-colors break-all">
                      ufdevsllc@gmail.com
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                  <FiMapPin className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-zinc-400">Engineering HQ</div>
                    <address className="text-zinc-200 not-italic text-xs leading-relaxed mt-0.5">
                      Vasai West, Mumbai, Maharashtra 401202, India
                    </address>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06]">
                <div className="text-xs text-zinc-400 mb-3">Verified Profiles</div>
                <div className="flex items-center gap-2.5">
                  <a
                    href="https://www.linkedin.com/in/ramesh-vishwakarma-957355234/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-2.5 rounded-full apple-glass text-zinc-300 hover:text-emerald-400 transition-colors"
                  >
                    <FaLinkedinIn className="w-4 h-4" />
                  </a>
                  <a
                    href="https://github.com/ufdevsllc"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="p-2.5 rounded-full apple-glass text-zinc-300 hover:text-emerald-400 transition-colors"
                  >
                    <FaGithub className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.instagram.com/ufdevsllc/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="p-2.5 rounded-full apple-glass text-zinc-300 hover:text-emerald-400 transition-colors"
                  >
                    <FaInstagram className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            <Link
              href="/pricing-calculator"
              className="apple-bento rounded-2xl p-5 flex items-center justify-between gap-3 hover:border-emerald-500/40 transition-all group"
            >
              <div>
                <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  Need a ballpark first?
                </div>
                <div className="text-sm font-medium text-white mt-0.5">
                  Open Interactive Cost Calculator
                </div>
              </div>
              <FiArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-emerald-400 shrink-0" />
            </Link>
          </div>

          {/* Right 8 Columns: Maximalist Form */}
          <div className="lg:col-span-8">
            {isSubmitted ? (
              <motion.div
                className="apple-bento rounded-3xl p-10 sm:p-14 text-center flex flex-col justify-center items-center min-h-[460px]"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                  <FiCheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-3">
                  Inquiry Received
                </h3>
                <p className="text-sm sm:text-base text-zinc-400 max-w-md mb-8 leading-relaxed">
                  {submitMode === 'whatsapp'
                    ? 'Your project brief has been formatted for WhatsApp. Our engineering lead will reply shortly.'
                    : 'Your project brief has been delivered to ufdevsllc@gmail.com. We will respond within 4–24 hours.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      subject: '',
                      region: 'United States',
                      budget: BUDGET_OPTIONS[1],
                      message: '',
                      services: [],
                    });
                  }}
                  className="px-6 py-3 rounded-full bg-[#F5F5F7] text-black text-sm font-semibold hover:bg-white transition-all"
                >
                  Send Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleDirectSubmit} className="apple-bento rounded-3xl p-6 sm:p-8 space-y-6">
                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-300 rounded-2xl px-4 py-3 text-xs sm:text-sm">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Alex Mercer"
                      className="w-full px-4 py-3 rounded-xl bg-[#0d0d10] border border-white/[0.1] text-[#F5F5F7] text-sm placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500/60 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300 mb-2">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="alex@startup.io"
                      className="w-full px-4 py-3 rounded-xl bg-[#0d0d10] border border-white/[0.1] text-[#F5F5F7] text-sm placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500/60 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-medium text-zinc-300 mb-2">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 415 555 0199"
                      className="w-full px-4 py-3 rounded-xl bg-[#0d0d10] border border-white/[0.1] text-[#F5F5F7] text-sm placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500/60 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-300 mb-2">
                      Project Headline
                    </label>
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Flutter MVP + Python AI Backend"
                      className="w-full px-4 py-3 rounded-xl bg-[#0d0d10] border border-white/[0.1] text-[#F5F5F7] text-sm placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500/60 transition-colors"
                    />
                  </div>
                </div>

                {/* Capabilities */}
                <div>
                  <span className="block text-xs font-medium text-zinc-300 mb-2.5">
                    Capabilities Needed
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_OPTIONS.map((service) => {
                      const active = formData.services.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => handleServiceToggle(service)}
                          className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-all ${
                            active
                              ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                              : 'bg-white/[0.02] border-white/[0.08] text-zinc-400 hover:text-white'
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Region & Budget */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-300 mb-2.5">
                      <FiGlobe className="w-3.5 h-3.5 text-emerald-400" /> Target Market
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {REGION_OPTIONS.map((reg) => (
                        <button
                          key={reg}
                          type="button"
                          onClick={() => setFormData((p) => ({ ...p, region: reg }))}
                          className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                            formData.region === reg
                              ? 'bg-white/10 border-white/30 text-white'
                              : 'bg-white/[0.02] border-white/[0.07] text-zinc-400 hover:text-white'
                          }`}
                        >
                          {reg}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-300 mb-2.5">
                      <FiClock className="w-3.5 h-3.5 text-emerald-400" /> Estimated Budget
                    </span>
                    <div className="space-y-2">
                      {BUDGET_OPTIONS.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setFormData((p) => ({ ...p, budget: b }))}
                          className={`w-full px-3 py-2 rounded-xl text-xs font-medium border text-left transition-all ${
                            formData.budget === b
                              ? 'bg-white/10 border-white/30 text-white'
                              : 'bg-white/[0.02] border-white/[0.07] text-zinc-400 hover:text-white'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300 mb-2">
                    Project Scope &amp; Timeline *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Share your product goals, target launch date, or existing links..."
                    className="w-full px-4 py-3 rounded-xl bg-[#0d0d10] border border-white/[0.1] text-[#F5F5F7] text-sm placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500/60 transition-colors"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleWhatsAppLaunch}
                    className="flex-1 py-3.5 px-6 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                  >
                    <FaWhatsapp className="w-4 h-4" /> Send via WhatsApp
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-3.5 px-6 rounded-full bg-[#F5F5F7] hover:bg-white text-black font-semibold text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <FiSend className="w-4 h-4" />
                    {isSubmitting ? 'Sending...' : 'Submit Brief via Email'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
