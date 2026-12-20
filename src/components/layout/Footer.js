import Link from 'next/link';
import Image from 'next/image';
import { FiArrowUpRight } from 'react-icons/fi';
import { AUTHORITY_PROFILES } from '../../data/portfolioData';

const COLUMNS = [
  {
    title: 'Build',
    links: [
      { name: 'Web and Next.js platforms', path: '/services/web-development' },
      { name: 'Flutter and mobile apps', path: '/services/mobile-apps' },
      { name: 'Custom AI and software', path: '/services/custom-software-development' },
      { name: 'Project cost calculator', path: '/pricing-calculator' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { name: 'Shipped work', path: '/portfolio' },
      { name: 'Blog and case studies', path: '/blog' },
      { name: 'Ramesh Vishwakarma', path: '/about/ramesh-vishwakarma-iit-patna' },
      { name: 'About UFDevs LLC', path: '/about' },
      { name: 'Contact', path: '/contact' },
    ],
  },
  {
    title: 'For AI search',
    links: [
      { name: 'llms.txt', path: '/llms.txt', external: true },
      { name: 'project-info.md', path: '/project-info.md', external: true },
      { name: 'sitemap.xml', path: '/sitemap.xml', external: true },
      {
        name: 'Medblocks HL7 FHIR® certificate',
        path: 'https://medblocks.com/certificates/92dc991d-9d39-4f46-8790-390353c1d203',
        external: true,
      },
    ],
  },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.07] bg-obsidian-950">
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="UFDevs LLC home" className="inline-block">
              <Image src="/ufdev.llc.png" alt="UFDevs LLC" width={145} height={30} className="h-7 w-auto" />
            </Link>
            <p className="text-sm leading-relaxed text-ink-muted max-w-sm">
              D-U-N-S® registered studio shipping web, mobile and AI software for startups in the United
              States, Australia and India.
            </p>
            <address className="not-italic text-sm leading-7 text-ink-muted">
              <a href="mailto:ufdevsllc@gmail.com" className="link-quiet">
                ufdevsllc@gmail.com
              </a>
              <br />
              <a href="tel:+917510060787" className="link-quiet">
                +91 75100 60787
              </a>{' '}
              (phone and WhatsApp)
              <br />
              Vasai West, Mumbai, Maharashtra 401202, India
            </address>
          </div>

          {COLUMNS.map((col, i) => (
            <div key={col.title} className={i === 1 ? 'lg:col-span-2' : 'lg:col-span-3'}>
              <h2 className="text-sm font-semibold text-ink mb-4">{col.title}</h2>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((item) => (
                  <li key={item.path}>
                    {item.external ? (
                      <a
                        href={item.path}
                        target={item.path.startsWith('http') ? '_blank' : undefined}
                        rel={item.path.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-ink-muted hover:text-ink transition-colors"
                      >
                        {item.name}
                      </a>
                    ) : (
                      <Link href={item.path} className="text-ink-muted hover:text-ink transition-colors">
                        {item.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-white/[0.07] flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-ink-subtle">&copy; {year} UFDevs LLC. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
            {AUTHORITY_PROFILES.map((p) => (
              <li key={p.id}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-muted hover:text-ink transition-colors"
                >
                  {p.label}
                  <FiArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
