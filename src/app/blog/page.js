import Link from 'next/link';
import Script from 'next/script';
import { FiArrowUpRight, FiBookOpen, FiClock, FiGlobe, FiLayers } from 'react-icons/fi';
import Layout from '../../components/layout/Layout';
import { PROJECT_BLOG_POSTS, ENGINEERING_GUIDES } from '../../data/blogData';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://ufdevs.live';

export const metadata = {
  title: 'Engineering Blog & Case Studies — CLOX, Second Innings, InvipRide & 10+ AI Apps',
  description:
    'Deep-dive architecture case studies and AEO/GEO engineering guides by Ramesh Vishwakarma (IIT Patna) & D-U-N-S® registered UFDevs LLC. Covering Flutter, Next.js, Python, HL7 FHIR, and GenAI.',
  keywords: [
    'UFDevs blog',
    'CLOX Australia freight backend',
    'Second Innings Flutter Python case study',
    'InvipRide vehicle rental platform',
    'GenAI app development case studies',
    'Ramesh Vishwakarma IIT Patna blog',
  ],
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
  openGraph: {
    title: 'UFDevs Engineering Blog & 13+ Production Case Studies',
    description:
      'Explore how UFDevs LLC ships production platforms for US, Australian, and Indian startups.',
    url: `${siteUrl}/blog`,
    type: 'website',
  },
};

const blogIndexJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'UFDevs LLC Engineering Blog & Case Studies',
  url: `${siteUrl}/blog`,
  publisher: {
    '@type': 'Organization',
    name: 'UFDevs LLC',
    url: siteUrl,
  },
  blogPost: PROJECT_BLOG_POSTS.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    url: `${siteUrl}/blog/${post.slug}`,
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: 'Ramesh Vishwakarma',
    },
  })),
};

export default function BlogPage() {
  const globalClients = PROJECT_BLOG_POSTS.filter((p) => p.category === 'Global Clients');
  const aiAndConsumer = PROJECT_BLOG_POSTS.filter((p) => p.category !== 'Global Clients');

  return (
    <Layout>
      <Script id="blog-index-jsonld" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(blogIndexJsonLd)}
      </Script>
      <div className="min-h-screen pt-24 pb-20 bg-black text-[#F5F5F7]">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="max-w-4xl mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full apple-glass text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-4">
              <FiBookOpen className="w-3.5 h-3.5" /> Architecture &amp; Case Studies
            </div>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-gradient-apple mb-4">
              Production blueprints. Real metrics.
            </h1>
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
              Technical breakdowns of every global client platform and AI product shipped by{' '}
              <Link
                href="/about/ramesh-vishwakarma-iit-patna"
                className="text-emerald-400 hover:underline font-medium"
              >
                Ramesh Vishwakarma
              </Link>{' '}
              and <strong className="text-zinc-200">UFDevs LLC</strong> across the US, Australia, and India.
            </p>
          </div>

          {/* Global Client Case Studies */}
          <section className="mb-16">
            <div className="flex items-center gap-2 mb-6">
              <FiGlobe className="w-5 h-5 text-emerald-400" />
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                Global Client Case Studies
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {globalClients.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="apple-bento rounded-3xl p-6 sm:p-8 flex flex-col justify-between group hover:border-emerald-500/40 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                        {post.region}
                      </span>
                      <span className="text-xs text-zinc-400 flex items-center gap-1">
                        <FiClock className="w-3.5 h-3.5" /> {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-white group-hover:text-emerald-300 transition-colors mb-3">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                      {post.directAnswer}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/[0.06] text-xs font-semibold text-white group-hover:text-emerald-400">
                    <span>Read Architecture Case Study</span>
                    <FiArrowUpRight className="w-4 h-4" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* AI SaaS & Consumer Mobile Apps */}
          <section className="mb-16">
            <div className="flex items-center gap-2 mb-6">
              <FiLayers className="w-5 h-5 text-emerald-400" />
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                GenAI SaaS &amp; Consumer App Breakdowns
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {aiAndConsumer.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="apple-bento rounded-3xl p-6 flex flex-col justify-between group hover:border-emerald-500/40 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/[0.05] text-emerald-300 border border-white/[0.08]">
                        {post.category}
                      </span>
                      <span className="text-[11px] text-zinc-400">{post.readTime}</span>
                    </div>
                    <h3 className="text-base font-semibold text-white group-hover:text-emerald-300 transition-colors mb-2.5">
                      {post.title}
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed mb-5 line-clamp-3">
                      {post.directAnswer}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs font-semibold text-zinc-200 group-hover:text-emerald-400">
                    <span>Read Breakdown</span>
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Engineering Guides */}
          <section className="mb-16">
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-6">
              Engineering &amp; Pricing Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ENGINEERING_GUIDES.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/blog/${guide.slug}`}
                  className="apple-bento rounded-2xl p-5 flex flex-col justify-between hover:border-white/25 transition-all group"
                >
                  <div>
                    <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider">
                      {guide.category}
                    </span>
                    <h3 className="text-sm font-semibold text-white mt-1.5 mb-2 group-hover:text-emerald-300">
                      {guide.title}
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed mb-4">{guide.excerpt}</p>
                  </div>
                  <span className="text-xs font-medium text-white inline-flex items-center gap-1 group-hover:text-emerald-400">
                    Read Guide <FiArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* CTA */}
          <div className="apple-bento rounded-3xl p-8 sm:p-12 text-center border border-emerald-500/20">
            <h2 className="text-2xl sm:text-4xl font-semibold text-white mb-3">
              Ready to build your next flagship product?
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto mb-7">
              Estimate your MVP cost in 30 seconds or book a direct architecture consultation with Ramesh Vishwakarma.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/pricing-calculator"
                className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-semibold transition-all"
              >
                Open Cost Calculator
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-full bg-[#F5F5F7] hover:bg-white text-black text-sm font-semibold transition-all"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
