export default function sitemap() {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://ufdevs.live';
    const currentDate = new Date().toISOString();

    const routes = [
        { route: '', priority: 1.0, changeFrequency: 'weekly' },
        { route: '/portfolio', priority: 0.98, changeFrequency: 'weekly' },
        { route: '/about', priority: 0.9, changeFrequency: 'weekly' },
        { route: '/about/ramesh-vishwakarma-iit-patna', priority: 0.98, changeFrequency: 'weekly' },
        { route: '/services', priority: 0.95, changeFrequency: 'weekly' },
        { route: '/services/web-development', priority: 1.0, changeFrequency: 'weekly' },
        { route: '/services/mobile-apps', priority: 1.0, changeFrequency: 'weekly' },
        { route: '/services/custom-software-development', priority: 1.0, changeFrequency: 'weekly' },
        { route: '/pricing-calculator', priority: 0.9, changeFrequency: 'weekly' },
        { route: '/contact', priority: 0.95, changeFrequency: 'weekly' },
        { route: '/blog', priority: 0.95, changeFrequency: 'weekly' },
        { route: '/portfolio/imaxx-tv-ott', priority: 0.93, changeFrequency: 'monthly' },
        { route: '/blog/web-app-development-guide', priority: 0.95, changeFrequency: 'weekly' },
        { route: '/blog/how-much-does-app-development-cost', priority: 0.95, changeFrequency: 'weekly' },
        { route: '/blog/web-development-technologies-comparison', priority: 0.95, changeFrequency: 'weekly' },
        { route: '/blog/ramesh-vishwakarma-iit-patna-journey-to-tech-success', priority: 0.92, changeFrequency: 'weekly' },
        { route: '/llms.txt', priority: 0.9, changeFrequency: 'weekly' },
        { route: '/project-info.md', priority: 0.9, changeFrequency: 'weekly' },
    ];

    return routes.map(({ route, priority, changeFrequency }) => ({
        url: `${baseUrl}${route}`,
        lastModified: currentDate,
        changeFrequency,
        priority,
    }));
}
