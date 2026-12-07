"use client";

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import {
  FiExternalLink,
  FiArrowUpRight,
  FiSmartphone,
  FiGlobe,
  FiPlay,
  FiCpu,
} from 'react-icons/fi';
import { FaGooglePlay, FaApple } from 'react-icons/fa';
import { CLIENT_AND_PRODUCT_PORTFOLIO } from '../../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  'All',
  'Live Play Store Apps',
  'Global Clients',
  'GenAI & SaaS',
  'Coming Soon',
];

const FALLBACK_COVERS = {
  clox: '/sofico.png',
  'second-innings': '/empowerhr.png',
  'bamons-kitchen': '/peekbicom.png',
  'imaxx-tv': '/trishain.png',
  invipride: '/school.png',
  'pitchers-ai': '/bitsin.png',
  'ai-contract-maker': '/bitsin.png',
  'ai-resume-maker': '/empowerhr.png',
  'ai-expense-tracker': '/sofico.png',
  'photo-gpt': '/peekbicom.png',
  exnow: '/school.png',
  crowdcast: '/trishain.png',
  'ai-astrology': '/images/og/duns.png',
  'ai-dating-app': '/ramesh2.jpeg',
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const gridRef = useRef(null);

  const filtered = CLIENT_AND_PRODUCT_PORTFOLIO.filter((p) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Live Play Store Apps') {
      return p.links.some((l) => l.type === 'play');
    }
    return p.category === activeCategory;
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!gridRef.current) return;
      const cards = Array.from(gridRef.current.children);

      // Reveal each card individually as it scrolls into the viewport
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: 34, scale: 0.97, opacity: 0.25 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.55,
            delay: (idx % 3) * 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              once: true,
            },
          }
        );

        const img = card.querySelector('.project-parallax-img');
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -6, scale: 1.08 },
            {
              yPercent: 6,
              scale: 1.08,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        }
      });

      ScrollTrigger.refresh();
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section id="portfolio" className="py-20 sm:py-28 bg-[#050708] border-t border-white/[0.06]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-3">
              Live Apps, Global Clients &amp; Studio Releases
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Real products. <span className="text-gradient-emerald">Live on Stores.</span>
            </h2>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl apple-glass self-start xl:self-auto shrink-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-emerald-500 text-black shadow-sm'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project) => {
            const coverSrc = project.image || FALLBACK_COVERS[project.id] || '/images/og/duns.png';
            return (
              <article
                key={project.id}
                className="rounded-3xl bg-[#0c1012] border border-white/[0.09] hover:border-emerald-500/40 overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1.5 shadow-xl shadow-black/40"
              >
                {/* Full-size Visual Cover Image */}
                <div className="relative h-52 overflow-hidden bg-zinc-900 border-b border-white/[0.07]">
                  <img
                    src={coverSrc}
                    alt={project.title}
                    className="project-parallax-img w-full h-full object-cover object-center will-change-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/65 backdrop-blur-md text-white border border-white/15">
                      {project.category === 'Global Clients' ? (
                        <FiGlobe className="w-3 h-3 text-emerald-400" />
                      ) : project.category === 'GenAI & SaaS' ? (
                        <FiCpu className="w-3 h-3 text-cyan-400" />
                      ) : project.category === 'Coming Soon' ? (
                        <FiPlay className="w-3 h-3 text-amber-400" />
                      ) : (
                        <FiSmartphone className="w-3 h-3 text-emerald-400" />
                      )}
                      {project.region}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-md ${
                        project.category === 'Coming Soon'
                          ? 'bg-amber-500 text-black'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/35'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          project.category === 'Coming Soon'
                            ? 'bg-black'
                            : 'bg-emerald-400 animate-pulse'
                        }`}
                      />
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="mb-2.5">
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/[0.07] text-emerald-300 border border-white/[0.08]">
                        {project.metric}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-white mb-2 group-hover:text-emerald-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4">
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

                    <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/[0.07]">
                      {project.links.map((link) =>
                        link.type === 'internal' ? (
                          <Link
                            key={link.url}
                            href={link.url}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-emerald-100 transition-colors"
                          >
                            {link.label} <FiArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        ) : (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.07] hover:bg-emerald-500 hover:text-black text-white text-xs font-semibold border border-white/10 transition-all"
                          >
                            {link.type === 'play' && <FaGooglePlay className="w-3 h-3" />}
                            {link.type === 'apple' && <FaApple className="w-3.5 h-3.5" />}
                            {link.type === 'web' && <FiExternalLink className="w-3 h-3" />}
                            <span>{link.label}</span>
                          </a>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
