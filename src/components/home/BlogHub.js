import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { PROJECT_BLOG_POSTS, ENGINEERING_GUIDES } from '../../data/blogData';

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

const BlogHub = () => {
  const lead = PROJECT_BLOG_POSTS.find((p) => p.slug.startsWith('second-innings')) || PROJECT_BLOG_POSTS[0];
  const rest = PROJECT_BLOG_POSTS.filter((p) => p.slug !== lead.slug).slice(0, 5);

  return (
    <section id="blog" aria-labelledby="blog-title" className="border-t border-white/[0.07] py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="blog-title" className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-ink max-w-2xl">
            Case studies and build notes.
          </h2>
          <Link href="/blog" className="link-quiet inline-flex items-center gap-2 text-[0.9375rem] font-medium self-start sm:self-auto">
            All {PROJECT_BLOG_POSTS.length} case studies
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <article className="lg:col-span-6 border-t border-white/[0.12] pt-6">
            <p className="text-sm text-ink-muted">
              {lead.region} · {lead.readTime} ·{' '}
              <time dateTime={lead.date}>{formatDate(lead.date)}</time>
            </p>
            <h3 className="mt-3 font-display text-2xl sm:text-[2rem] font-semibold leading-tight tracking-tight text-ink">
              <Link href={`/blog/${lead.slug}`} className="hover:text-signal transition-colors">
                {lead.title}
              </Link>
            </h3>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">{lead.directAnswer}</p>
            {lead.specs && (
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/[0.08] pt-5 text-sm">
                {Object.entries(lead.specs)
                  .filter(([k]) => !['Live URL', 'Engineering Partner'].includes(k))
                  .slice(0, 4)
                  .map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-ink-subtle">{k}</dt>
                      <dd className="mt-0.5 text-ink">{v}</dd>
                    </div>
                  ))}
              </dl>
            )}
          </article>

          <ol className="lg:col-span-6 border-t border-white/[0.12]">
            {rest.map((post) => (
              <li key={post.slug} className="border-b border-white/[0.08]">
                <Link href={`/blog/${post.slug}`} className="group flex items-start justify-between gap-6 py-5">
                  <span>
                    <span className="block text-xs text-ink-muted">
                      {post.region} · {post.category} · {post.readTime}
                    </span>
                    <span className="mt-1.5 block text-base sm:text-lg font-medium leading-snug text-ink group-hover:text-signal transition-colors">
                      {post.title}
                    </span>
                  </span>
                  <FiArrowRight className="mt-6 h-4 w-4 shrink-0 text-ink-subtle group-hover:text-ink" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14">
          <h3 className="text-sm font-semibold text-ink">Guides</h3>
          <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
            {ENGINEERING_GUIDES.map((g) => (
              <li key={g.slug}>
                <Link href={`/blog/${g.slug}`} className="group block">
                  <span className="block text-xs text-ink-muted">{g.category}</span>
                  <span className="mt-1 block text-[0.9375rem] font-medium text-ink group-hover:text-signal transition-colors">
                    {g.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default BlogHub;
