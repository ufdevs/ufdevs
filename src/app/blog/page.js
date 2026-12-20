import Link from 'next/link';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import Layout from '../../components/layout/Layout';
import { PROJECT_BLOG_POSTS, ENGINEERING_GUIDES } from '../../data/blogData';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://ufdevs.live';

export const metadata = {
  title: 'Engineering Blog & Case Studies — CLOX, Second Innings, MateGPT, GPTAstro & More',
  description:
    'Architecture case studies and engineering guides by Ramesh Vishwakarma (IIT Patna) and D-U-N-S® registered UFDevs LLC: CLOX, Second Innings, Bamon’s Kitchen, InvipRide, MateGPT, GPTAstro, PhotoGPT, ExNow and more.',
  keywords: [
    'UFDevs blog',
    'CLOX Australia freight backend',
    'Second Innings Flutter Python case study',
    'InvipRide vehicle rental platform',
    'MateGPT AI dating app',
    'GPTAstro AstroGPT',
    'PhotoGPT',
    'ExNow exnow.in',
    'Ramesh Vishwakarma IIT Patna blog',
  ],
  alternates: { canonical: `${siteUrl}/blog` },
  openGraph: {
    title: `UFDevs Engineering Blog & ${PROJECT_BLOG_POSTS.length} Case Studies`,
    description: 'How UFDevs LLC ships production platforms for US, Australian and Indian startups.',
    url: `${siteUrl}/blog`,
    type: 'website',
  },
};

const blogIndexJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'UFDevs LLC Engineering Blog & Case Studies',
  url: `${siteUrl}/blog`,
  publisher: { '@type': 'Organization', '@id': `${siteUrl}/#organization`, name: 'UFDevs LLC', url: siteUrl },
  blogPost: PROJECT_BLOG_POSTS.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    url: `${siteUrl}/blog/${post.slug}`,
    datePublished: post.date,
    author: { '@type': 'Person', '@id': `${siteUrl}/#founder`, name: 'Ramesh Vishwakarma' },
  })),
};

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export default function BlogPage() {
  const clients = PROJECT_BLOG_POSTS.filter((p) => p.category === 'Global Clients');
  const products = PROJECT_BLOG_POSTS.filter((p) => p.category !== 'Global Clients');

  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogIndexJsonLd) }} />
      <div className="pt-28 sm:pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6">
          <header className="grid grid-cols-1 gap-6 border-b border-white/[0.1] pb-12 lg:grid-cols-12 lg:items-end">
            <h1 className="lg:col-span-8 font-display text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.05] text-ink">
              Case studies and build notes from shipped products.
            </h1>
            <p className="lg:col-span-4 text-base leading-relaxed text-ink-muted">
              {PROJECT_BLOG_POSTS.length} case studies and {ENGINEERING_GUIDES.length} guides, written by{' '}
              <Link href="/about/ramesh-vishwakarma-iit-patna" className="link-quiet">
                Ramesh Vishwakarma
              </Link>
              .
            </p>
          </header>

          <section aria-labelledby="clients-title" className="mt-14">
            <h2 id="clients-title" className="text-sm font-semibold text-ink">
              Client platforms
            </h2>
            <ol className="mt-4 border-t border-white/[0.08]">
              {clients.map((post) => (
                <li key={post.slug} className="border-b border-white/[0.08]">
                  <article className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:gap-10">
                    <p className="lg:col-span-3 text-sm text-ink-muted">
                      {post.region}
                      <span className="block">
                        {post.readTime} · <time dateTime={post.date}>{formatDate(post.date)}</time>
                      </span>
                    </p>
                    <div className="lg:col-span-9">
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight tracking-tight text-ink">
                        <Link href={`/blog/${post.slug}`} className="hover:text-signal transition-colors">
                          {post.title}
                        </Link>
                      </h3>
                      <p className="mt-3 max-w-3xl text-[0.9375rem] sm:text-base leading-relaxed text-ink-muted">
                        {post.directAnswer}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        <Link href={`/blog/${post.slug}`} className="link-quiet inline-flex items-center gap-1.5">
                          Read the case study <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        {post.liveUrl && (
                          <a
                            href={post.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-ink-muted hover:text-ink"
                          >
                            Live product <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="products-title" className="mt-20">
            <h2 id="products-title" className="text-sm font-semibold text-ink">
              AI and consumer apps we publish
            </h2>
            <ul className="mt-4 grid grid-cols-1 border-t border-white/[0.08] md:grid-cols-2">
              {products.map((post, i) => (
                <li
                  key={post.slug}
                  className={`border-b border-white/[0.08] ${i % 2 === 1 ? 'md:border-l md:pl-8' : 'md:pr-8'}`}
                >
                  <Link href={`/blog/${post.slug}`} className="group block py-6">
                    <span className="block text-xs text-ink-muted">
                      {post.category} · {post.readTime}
                    </span>
                    <span className="mt-2 block text-lg font-medium leading-snug text-ink group-hover:text-signal transition-colors">
                      {post.title}
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-ink-muted line-clamp-2">{post.directAnswer}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="guides-title" className="mt-20">
            <h2 id="guides-title" className="text-sm font-semibold text-ink">
              Guides
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
              {ENGINEERING_GUIDES.map((g) => (
                <li key={g.slug} className="bg-obsidian-950">
                  <Link href={`/blog/${g.slug}`} className="group flex h-full flex-col p-6 hover:bg-obsidian-900 transition-colors">
                    <span className="text-xs text-ink-muted">{g.category}</span>
                    <span className="mt-2 text-base font-medium text-ink group-hover:text-signal transition-colors">{g.title}</span>
                    <span className="mt-2 text-sm leading-relaxed text-ink-muted">{g.excerpt}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="blog-cta" className="mt-20 grid grid-cols-1 gap-6 border-t border-white/[0.1] pt-12 lg:grid-cols-12 lg:items-center">
            <h2 id="blog-cta" className="lg:col-span-7 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
              Building something similar?
            </h2>
            <div className="lg:col-span-5 flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Link href="/pricing-calculator" className="btn btn-primary">
                Estimate your project
              </Link>
              <Link href="/contact" className="btn btn-quiet">
                Contact us
              </Link>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
