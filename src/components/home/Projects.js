"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { FiExternalLink, FiArrowUpRight, FiSmartphone, FiGlobe } from 'react-icons/fi';
import { CLIENT_AND_PRODUCT_PORTFOLIO } from '../../data/portfolioData';

const CATEGORIES = ['All', 'Global Clients', 'GenAI & SaaS', 'Consumer Apps'];

const Projects = ({ showAllByDefault = false }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? CLIENT_AND_PRODUCT_PORTFOLIO
      : CLIENT_AND_PRODUCT_PORTFOLIO.filter((p) => p.category === activeCategory);

  const visibleProjects = showAllByDefault ? filtered : filtered;

  return (
    <section id="portfolio" className="py-20 sm:py-28 bg-black border-t border-white/[0.06]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-3">
              Shipped Ecosystem (13+ Products)
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-gradient-apple">
              Real products. Live users.
            </h2>
          </div>

          {/* Apple-style Segmented Filter Control */}
          <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl apple-glass self-start">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-[#F5F5F7] text-black shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                className={`apple-bento rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden group ${
                  project.featured && activeCategory === 'All' && idx < 2 ? 'lg:col-span-2' : ''
                }`}
              >
                {/* Subtle top gradient sheen */}
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${project.accent} opacity-60 group-hover:opacity-100 transition-opacity`}
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/[0.06] text-zinc-200 border border-white/[0.08]">
                      {project.category === 'Global Clients' ? (
                        <FiGlobe className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <FiSmartphone className="w-3 h-3 text-cyan-400" />
                      )}
                      {project.region} • {project.metric}
                    </span>
                    <span className="text-[11px] font-medium text-emerald-400">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-2.5">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div className="relative z-10 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-white/[0.04] text-zinc-300 border border-white/[0.06]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/[0.06]">
                    {project.links.map((link) =>
                      link.type === 'internal' ? (
                        <Link
                          key={link.url}
                          href={link.url}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-emerald-400 transition-colors"
                        >
                          {link.label} <FiArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      ) : (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                        >
                          {link.label} <FiExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {!showAllByDefault && (
          <div className="mt-10 text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full apple-glass text-sm font-medium text-white hover:bg-white/[0.1] transition-all"
            >
              Open Full Portfolio Directory <FiArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
