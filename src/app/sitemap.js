import { PROJECT_BLOG_POSTS } from '../data/blogData';

export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://ufdevs.live';
  const currentDate = new Date().toISOString();

  const rameshImages = [
    `${baseUrl}/rameshvishwakarma.jpeg`,
    `${baseUrl}/ramesh2.jpeg`,
    `${baseUrl}/ufdevsteam.jpeg`,
    `${baseUrl}/images/og/ramesh_iitp_full_stack_winner.jpeg`,
    `${baseUrl}/images/og/ramesh_iitp_winner.jpeg`,
    `${baseUrl}/images/og/ramesh_iitp_stc_member.jpeg`,
    `${baseUrl}/images/og/duns.png`,
  ];

  const staticRoutes = [
    { route: '', priority: 1.0, changeFrequency: 'weekly', images: rameshImages },
    { route: '/blog', priority: 0.99, changeFrequency: 'daily', images: [`${baseUrl}/rameshvishwakarma.jpeg`, `${baseUrl}/images/og/duns.png`] },
    { route: '/about/ramesh-vishwakarma-iit-patna', priority: 0.99, changeFrequency: 'weekly', images: rameshImages },
    { route: '/portfolio', priority: 0.98, changeFrequency: 'weekly' },
    { route: '/about', priority: 0.9, changeFrequency: 'weekly', images: [`${baseUrl}/ufdevsteam.jpeg`] },
    { route: '/services', priority: 0.95, changeFrequency: 'weekly' },
    { route: '/services/web-development', priority: 1.0, changeFrequency: 'weekly' },
    { route: '/services/mobile-apps', priority: 1.0, changeFrequency: 'weekly' },
    { route: '/services/custom-software-development', priority: 1.0, changeFrequency: 'weekly' },
    { route: '/pricing-calculator', priority: 0.95, changeFrequency: 'weekly' },
    { route: '/contact', priority: 0.95, changeFrequency: 'weekly' },
    { route: '/portfolio/imaxx-tv-ott', priority: 0.93, changeFrequency: 'monthly' },
    { route: '/blog/web-app-development-guide', priority: 0.9, changeFrequency: 'monthly' },
    { route: '/blog/how-much-does-app-development-cost', priority: 0.9, changeFrequency: 'monthly' },
    { route: '/blog/web-development-technologies-comparison', priority: 0.9, changeFrequency: 'monthly' },
    { route: '/blog/ramesh-vishwakarma-iit-patna-journey-to-tech-success', priority: 0.92, changeFrequency: 'weekly', images: rameshImages },
    { route: '/llms.txt', priority: 0.9, changeFrequency: 'weekly' },
    { route: '/project-info.md', priority: 0.9, changeFrequency: 'weekly' },
  ];

  const blogRoutes = PROJECT_BLOG_POSTS.map((post) => ({
    route: `/blog/${post.slug}`,
    priority: 0.92,
    changeFrequency: 'weekly',
    images: [`${baseUrl}/rameshvishwakarma.jpeg`],
  }));

  return [...staticRoutes, ...blogRoutes].map(({ route, priority, changeFrequency, images }) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency,
    priority,
    ...(images ? { images } : {}),
  }));
}
