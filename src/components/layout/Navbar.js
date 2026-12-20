"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { FiMenu, FiX, FiArrowRight } from 'react-icons/fi';

const NAV_LINKS = [
  { name: 'Work', path: '/portfolio' },
  { name: 'Services', path: '/services' },
  { name: 'Pricing', path: '/pricing-calculator' },
  { name: 'Blog', path: '/blog' },
  { name: 'Founder', path: '/about/ramesh-vishwakarma-iit-patna' },
  { name: 'Contact', path: '/contact' },
];

const isActive = (pathname, path) => pathname === path || pathname?.startsWith(`${path}/`);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        isScrolled || isOpen
          ? 'bg-obsidian-950/90 backdrop-blur-md border-b border-white/[0.07]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav aria-label="Primary" className="container mx-auto px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-6">
          <Link href="/" className="flex items-center shrink-0" aria-label="UFDevs LLC home">
            <Image
              src="/ufdev.llc.png"
              alt="UFDevs LLC"
              width={116}
              height={24}
              className="h-6 w-auto"
              priority
            />
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.path);
              return (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    aria-current={active ? 'page' : undefined}
                    className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                      active ? 'text-ink' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {link.name}
                    {active && <span className="block h-px mt-1 bg-signal" aria-hidden="true" />}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Link href="/pricing-calculator" className="btn btn-primary hidden sm:inline-flex !min-h-0 !py-2 !px-4 text-sm">
              Estimate your project
            </Link>
            <button
              type="button"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsOpen((v) => !v)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-ink"
            >
              {isOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div id="mobile-menu" hidden={!isOpen} className="lg:hidden pb-5">
          <ul className="border-t border-white/[0.07] pt-2">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.path);
              return (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between py-3 text-base border-b border-white/[0.05] ${
                      active ? 'text-signal' : 'text-ink'
                    }`}
                  >
                    {link.name}
                    <FiArrowRight className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/pricing-calculator" className="btn btn-primary w-full mt-4">
            Estimate your project
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
