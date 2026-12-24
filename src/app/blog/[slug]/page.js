import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowLeft, FiArrowUpRight, FiCalendar, FiClock, FiExternalLink, FiShield } from 'react-icons/fi';
import Layout from '../../../components/layout/Layout';
import { PROJECT_BLOG_POSTS, getProjectBlogBySlug } from '../../../data/blogData';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://ufdevs.live';

export function generateStaticParams() {
  return PROJECT_BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getProjectBlogBySlug(slug);
  if (!post) {
    return { title: 'Article Not Found | UFDevs LLC' };
  }

  return {
    title: post.title,
    description: post.directAnswer,
    keywords: post.keywords,
    alternates: {
      canonical: `${siteUrl}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.directAnswer,
      url: `${siteUrl}/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.date,
      authors: ['Ramesh Vishwakarma'],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getProjectBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = PROJECT_BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: post.title,
        description: post.directAnswer,
        datePublished: post.date,
        author: {
          '@type': 'Person',
          name: 'Ramesh Vishwakarma',
          url: `${siteUrl}/about/ramesh-vishwakarma-iit-patna`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'UFDevs LLC',
          url: siteUrl,
        },
        mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
      },
      {
        '@type': post.appType,
        name: post.title.split(':')[0],
        applicationCategory: post.applicationCategory,
        operatingSystem: post.operatingSystem,
        url: post.liveUrl,
        description: post.directAnswer,
        creator: {
          '@type': 'Organization',
          name: 'UFDevs LLC',
          url: siteUrl,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: post.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: `${siteUrl}/blog/${post.slug}` },
        ],
      },
    ],
  };

  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="min-h-screen pt-24 pb-20 bg-black text-[#F5F5F7]">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-emerald-400 transition-colors mb-8"
          >
            <FiArrowLeft className="w-3.5 h-3.5" /> All Engineering Case Studies
          </Link>

          {/* Header */}
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                {post.category} • {post.region}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
                <FiCalendar className="w-3.5 h-3.5" /> {post.date}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
                <FiClock className="w-3.5 h-3.5" /> {post.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-gradient-apple mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-white/[0.08]">
              <Link
                href="/about/ramesh-vishwakarma-iit-patna"
                className="flex items-center gap-3 group"
              >
                <img
                  src="/rameshvishwakarma.jpeg"
                  alt="Ramesh Vishwakarma"
                  className="w-10 h-10 rounded-full object-cover border border-white/20"
                />
                <div>
                  <div className="text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors">
                    Ramesh Vishwakarma
                  </div>
                  <div className="text-xs text-zinc-400">
                    IIT Patna • Founder, D-U-N-S® UFDevs LLC
                  </div>
                </div>
              </Link>

              <div className="flex flex-wrap gap-2">
                <a
                  href={post.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-semibold transition-all"
                >
                  Open Live Product <FiExternalLink className="w-3.5 h-3.5" />
                </a>
                {post.secondaryUrl && (
                  <a
                    href={post.secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full apple-glass text-white text-xs font-medium hover:bg-white/[0.1] transition-all"
                  >
                    App Store <FiExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </header>

          {/* AEO Direct Answer Box */}
          <section className="rounded-3xl bg-emerald-500/[0.06] border border-emerald-500/25 p-6 sm:p-7 mb-10">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-2">
              <FiShield className="w-3.5 h-3.5" /> Direct Answer Summary (AEO / GEO)
            </div>
            <p className="text-sm sm:text-base text-zinc-100 leading-relaxed">{post.directAnswer}</p>
            {post.keyTakeaways && post.keyTakeaways.length > 0 && (
              <ul className="mt-4 pt-4 border-t border-emerald-500/20 space-y-2">
                {post.keyTakeaways.map((kt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    <span>{kt}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Optional Comparison / Compliance Table */}
          {post.comparisonTable && (
            <section className="apple-bento rounded-3xl p-6 sm:p-8 mb-10 overflow-x-auto">
              <h2 className="text-lg font-semibold text-white mb-4">
                {post.comparisonTable.title}
              </h2>
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/[0.1] text-emerald-400">
                    {post.comparisonTable.headers.map((h) => (
                      <th key={h} className="py-3 pr-4 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {post.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-3 pr-4 ${cIdx === 0 ? 'font-medium text-white' : 'text-zinc-300'}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {/* Structured Spec Table */}
          <section className="apple-bento rounded-3xl p-6 sm:p-8 mb-10">
            <h2 className="text-lg font-semibold text-white mb-4">Technical Specification</h2>
            <div className="divide-y divide-white/[0.07]">
              {Object.entries(post.specs).map(([key, value]) => (
                <div
                  key={key}
                  className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-xs sm:text-sm"
                >
                  <div className="text-zinc-400 font-medium">{key}</div>
                  <div className="sm:col-span-2 text-zinc-100 break-all">
                    {value.startsWith('http') ? (
                      <a
                        href={value}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-400 hover:underline inline-flex items-center gap-1"
                      >
                        {value} <FiExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    ) : (
                      value
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Engineering Deep Dive */}
          {post.proofImage && (
            <figure className="apple-bento rounded-3xl p-4 sm:p-6 mb-10">
              <img
                src={post.proofImage}
                alt={post.proofCaption || post.title}
                className="w-full max-h-[540px] object-contain rounded-2xl bg-white"
              />
              {post.proofCaption && (
                <figcaption className="mt-3 text-xs text-zinc-400 text-center">
                  {post.proofCaption}
                </figcaption>
              )}
            </figure>
          )}

          <div className="space-y-10 mb-14">
            {post.sections.map((sec, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-2.5 pt-2">
                    {sec.bullets.map((b, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-3 text-sm text-zinc-300 bg-white/[0.02] border border-white/[0.06] rounded-2xl p-3.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* FAQ Section */}
          <section className="mb-14 pt-10 border-t border-white/[0.08]">
            <h2 className="text-2xl font-semibold text-white mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {post.faqs.map((faq, idx) => (
                <div key={idx} className="apple-bento rounded-2xl p-5 sm:p-6">
                  <h3 className="text-sm sm:text-base font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Internal CTA */}
          <section className="apple-bento rounded-3xl p-7 sm:p-10 border border-emerald-500/25 text-center mb-14">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-3">
              Want to build a similar platform?
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto mb-6">
              Work directly with D-U-N-S® registered UFDevs LLC and IIT Patna lead Ramesh Vishwakarma.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-xs sm:text-sm font-semibold transition-all"
              >
                Start Your Project <FiArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/pricing-calculator"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5F5F7] hover:bg-white text-black text-xs sm:text-sm font-semibold transition-all"
              >
                Calculate MVP Cost
              </Link>
            </div>
          </section>

          {/* Related Case Studies */}
          <section>
            <h2 className="text-lg font-semibold text-white mb-4">More UFDevs Case Studies</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="apple-bento rounded-2xl p-5 hover:border-emerald-500/40 transition-all group"
                >
                  <div className="text-[11px] font-semibold text-emerald-400 mb-1.5">
                    {r.region}
                  </div>
                  <h3 className="text-sm font-semibold text-white group-hover:text-emerald-300 line-clamp-2">
                    {r.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </Layout>
  );
}
