export default function robots() {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://ufdevs.live';
    return {
        rules: [
            {
                userAgent: '*',
                allow: ['/', '/llms.txt', '/project-info.md'],
                disallow: ['/api/', '/private/', '/*?q=*', '/admin/', '/login/', '/dashboard/'],
            },
            {
                userAgent: ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'Googlebot', 'Googlebot-Image'],
                allow: [
                    '/',
                    '/llms.txt',
                    '/project-info.md',
                    '/portfolio',
                    '/services/',
                    '/about/',
                    '/blog/',
                    '/images/',
                    '/rameshvishwakarma.jpeg',
                    '/ramesh2.jpeg',
                    '/ufdevsteam.jpeg',
                ],
                disallow: ['/api/', '/private/'],
            },
        ],
        sitemap: `${baseUrl}/sitemap.xml`,
    };
}
