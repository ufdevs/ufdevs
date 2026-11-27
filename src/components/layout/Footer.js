"use client";

import Link from 'next/link';
import Image from 'next/image';
import { FiPhone, FiMail, FiMapPin, FiLinkedin, FiTwitter, FiInstagram, FiGithub, FiShield } from 'react-icons/fi';

const Footer = () => {
  const year = new Date().getFullYear();

  const services = [
    { name: 'Next.js Web Platforms', path: '/services/web-development' },
    { name: 'Flutter & Mobile Apps', path: '/services/mobile-apps' },
    { name: 'Custom AI & Software', path: '/services/custom-software-development' },
    { name: 'Cost Estimator', path: '/pricing-calculator' },
  ];

  const company = [
    { name: 'Portfolio (13+ Shipped)', path: '/portfolio' },
    { name: 'Ramesh Vishwakarma (IIT Patna)', path: '/about/ramesh-vishwakarma-iit-patna' },
    { name: 'About UFDevs LLC', path: '/about' },
    { name: 'Insights & Guides', path: '/blog' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const aiResources = [
    { name: 'llms.txt (AI Index)', path: '/llms.txt', external: true },
    { name: 'project-info.md (GEO/AEO)', path: '/project-info.md', external: true },
    { name: 'iMaxx TV Case Study', path: '/portfolio/imaxx-tv-ott' },
    {
      name: 'Medblocks FHIR® Cert',
      path: 'https://medblocks.com/certificates/92dc991d-9d39-4f46-8790-390353c1d203',
      external: true,
    },
  ];

  return (
    <footer className="bg-black text-zinc-300 pt-20 pb-10 border-t border-white/[0.08]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/ufdev.llc.png"
                alt="UFDevs LLC Logo"
                width={150}
                height={40}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              D-U-N-S® registered global engineering partner building Next.js platforms, Flutter mobile apps, and GenAI systems for startups in the US, Australia, and India.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-300">
              <FiShield className="w-3.5 h-3.5" />
              Dun & Bradstreet (D-U-N-S®) Verified Entity
            </div>
            <div className="space-y-2.5 text-sm pt-1">
              <a href="tel:+917510060787" className="flex items-center gap-2.5 text-zinc-300 hover:text-white transition-colors">
                <FiPhone className="text-emerald-400 w-4 h-4 shrink-0" />
                +91 7510060787
              </a>
              <a href="mailto:ufdevsllc@gmail.com" className="flex items-center gap-2.5 text-zinc-300 hover:text-white transition-colors">
                <FiMail className="text-emerald-400 w-4 h-4 shrink-0" />
                ufdevsllc@gmail.com
              </a>
              <div className="flex items-start gap-2.5 text-zinc-400">
                <FiMapPin className="text-emerald-400 w-4 h-4 shrink-0 mt-0.5" />
                <span>Vasai West, Mumbai, Maharashtra 401202, India</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-5">
              Capabilities
            </h3>
            <ul className="space-y-3 text-sm">
              {services.map((item) => (
                <li key={item.path}>
                  <Link href={item.path} className="text-zinc-300 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-5">
              Studio & Proof
            </h3>
            <ul className="space-y-3 text-sm">
              {company.map((item) => (
                <li key={item.path}>
                  <Link href={item.path} className="text-zinc-300 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* AI / GEO Context */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-5">
              AI & Verification
            </h3>
            <ul className="space-y-3 text-sm">
              {aiResources.map((item) => (
                <li key={item.path}>
                  {item.external ? (
                    <a
                      href={item.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-300 hover:text-emerald-400 transition-colors"
                    >
                      {item.name}
                    </a>
                  ) : (
                    <Link href={item.path} className="text-zinc-300 hover:text-emerald-400 transition-colors">
                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.08] pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-500">
            &copy; {year} UFDevs LLC. All rights reserved. Serving US, Australia &amp; India.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/ramesh-vishwakarma-957355234/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <FiLinkedin size={18} />
            </a>
            <a
              href="https://x.com/CrowdTaskGlobe"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <FiTwitter size={18} />
            </a>
            <a
              href="https://www.instagram.com/ufdevsllc/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <FiInstagram size={18} />
            </a>
            <a
              href="https://github.com/ufdevsllc"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <FiGithub size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
