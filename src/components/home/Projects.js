"use client";

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiBookOpen } from 'react-icons/fi';
import { FaGooglePlay, FaApple } from 'react-icons/fa';
import { CLIENT_AND_PRODUCT_PORTFOLIO } from '../../data/portfolioData';
import { PROJECT_BLOG_POSTS } from '../../data/blogData';

const hasPlay = (p) => p.links.some((l) => l.type === 'play');

const FILTERS = [
  { id: 'all', label: 'All', test: () => true },
  { id: 'clients', label: 'Client platforms', test: (p) => p.category === 'Global Clients' },
  { id: 'ai', label: 'AI and SaaS', test: (p) => p.category === 'GenAI & SaaS' },
  { id: 'consumer', label: 'Consumer apps', test: (p) => p.category === 'Consumer Apps' },
  { id: 'play', label: 'Ufdevs LLC on Google Play', test: (p) => hasPlay(p) && p.category !== 'Global Clients' },
  { id: 'soon', label: 'Coming soon', test: (p) => p.category === 'Coming Soon' },
];

const CATEGORY_LABEL = {
  'Global Clients': 'Client platform',
  'GenAI & SaaS': 'AI and SaaS',
  'Consumer Apps': 'Consumer app',
  'Coming Soon': 'In development',
};

const caseStudyFor = (id) => PROJECT_BLOG_POSTS.find((post) => post.slug.startsWith(id))?.slug;

const LinkIcon = ({ type }) => {
  if (type === 'play') return <FaGooglePlay className="h-3 w-3" aria-hidden="true" />;
  if (type === 'apple') return <FaApple className="h-3.5 w-3.5" aria-hidden="true" />;
  return <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />;
};

const ProjectLinks = ({ project }) => {
  const caseSlug = caseStudyFor(project.id);
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
      {project.links.map((link) => (
        <li key={link.url}>
          {link.type === 'internal' ? (
            <Link href={link.url} className="inline-flex items-center gap-1.5 text-ink link-quiet">
              {link.label}
              <LinkIcon type={link.type} />
            </Link>
          ) : (
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink link-quiet"
            >
              <LinkIcon type={link.type} />
              {link.label}
              <span className="sr-only"> for {project.shortTitle}</span>
            </a>
          )}
        </li>
      ))}
      {caseSlug && (
        <li>
          <Link href={`/blog/${caseSlug}`} className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink">
            <FiBookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Case study
            <span className="sr-only"> for {project.shortTitle}</span>
          </Link>
        </li>
      )}
    </ul>
  );
};

const ProjectCard = ({ project }) => {
  const mau = /MAU/.test(project.metric) ? project.metric.split(' ')[0] : null;

  if (project.image) {
    return (
      <article
        id={`portfolio-${project.id}`}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-obsidian-850 hover:border-white/20 transition-colors scroll-mt-24"
      >
        <div className="relative aspect-[16/9] w-full bg-obsidian-800">
          <Image
            src={project.image}
            alt={project.imageAlt || `${project.title} preview`}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className={project.id === 'sheru-bhai' ? 'object-cover object-[50%_30%]' : 'object-cover object-center'}
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="text-xs text-ink-muted">
            {project.region} · {CATEGORY_LABEL[project.category]}
          </p>
          <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink">{project.title}</h3>
          {mau ? (
            <p className="mt-3">
              <span className="font-display text-3xl font-semibold text-ink">{mau}</span>
              <span className="ml-2 text-sm text-ink-muted">monthly active users</span>
            </p>
          ) : (
            <p className="mt-1 text-sm text-ink-muted">{project.status}</p>
          )}
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted line-clamp-4">{project.description}</p>
          {project.tags?.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
              {project.tags.slice(0, 3).map((tag) => (
                <li key={tag} className="rounded-md border border-white/[0.08] px-2 py-0.5 text-xs text-ink-muted">
                  {tag}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-auto pt-5">
            <ProjectLinks project={project} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      id={`portfolio-${project.id}`}
      className="flex h-full flex-col rounded-2xl border border-white/10 bg-obsidian-850 p-6 hover:border-white/20 transition-colors scroll-mt-24"
    >
      <p className="text-xs text-ink-muted">
        {project.region} · {CATEGORY_LABEL[project.category]}
      </p>
      <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink">{project.title}</h3>
      {mau ? (
        <p className="mt-4">
          <span className="font-display text-3xl font-semibold text-ink">{mau}</span>
          <span className="ml-2 text-sm text-ink-muted">monthly active users</span>
        </p>
      ) : (
        <p className="mt-2 text-sm text-ink-muted">{project.status}</p>
      )}
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted line-clamp-4">{project.description}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
        {project.tags.slice(0, 3).map((tag) => (
          <li key={tag} className="rounded-md border border-white/[0.08] px-2 py-0.5 text-xs text-ink-muted">
            {tag}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-5">
        <div className="border-t border-white/[0.06] pt-4">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
};

const Projects = ({ headingLevel = 'h2' }) => {
  const [filter, setFilter] = useState('all');
  const reduceMotion = useReducedMotion();
  const Heading = headingLevel;

  const counts = useMemo(
    () => Object.fromEntries(FILTERS.map((f) => [f.id, CLIENT_AND_PRODUCT_PORTFOLIO.filter(f.test).length])),
    []
  );
  const active = FILTERS.find((f) => f.id === filter);
  const items = CLIENT_AND_PRODUCT_PORTFOLIO.filter(active.test);

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="py-20 sm:py-28 scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Heading id="portfolio-title" className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
              Shipped work, with links you can open.
            </Heading>
            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-ink-muted">
              Client platforms in the US, Australia and India, plus the AI and consumer apps we publish ourselves.
            </p>
          </div>
          <p className="lg:col-span-5 text-sm text-ink-muted lg:text-right" aria-live="polite">
            Showing {items.length} of {CLIENT_AND_PRODUCT_PORTFOLIO.length} projects
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter projects"
          className="no-scrollbar -mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {FILTERS.map((f) => {
            const selected = f.id === filter;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(f.id)}
                className={`shrink-0 rounded-lg border px-3.5 py-2 text-sm transition-colors ${
                  selected
                    ? 'border-signal bg-signal text-signal-ink font-semibold'
                    : 'border-white/10 text-ink-muted hover:border-white/25 hover:text-ink'
                }`}
              >
                {f.label}
                <span className={`ml-2 font-mono text-xs ${selected ? 'text-signal-ink/80' : 'text-ink-subtle'}`}>
                  {counts[f.id]}
                </span>
              </button>
            );
          })}
        </div>

        <motion.ul layout={!reduceMotion} className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((project) => (
              <motion.li
                key={project.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22 }}
              >
                <ProjectCard project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
};

export default Projects;
