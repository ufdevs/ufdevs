"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { FiMenu, FiX, FiArrowUpRight, FiChevronDown } from 'react-icons/fi';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Blog', path: '/blog' },
    { name: 'Work', path: '/portfolio' },
    {
      name: 'Services',
      path: '/services',
      dropdown: true,
      subItems: [
        { name: 'Web & Next.js Platforms', path: '/services/web-development' },
        { name: 'Flutter & Mobile Apps', path: '/services/mobile-apps' },
        { name: 'Custom AI & Software', path: '/services/custom-software-development' },
      ],
    },
    { name: 'Ramesh', path: '/about/ramesh-vishwakarma-iit-patna' },
    { name: 'Pricing', path: '/pricing-calculator' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Scroll Progress Line */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-400 origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
      {/* Top Announcement Strip */}
      <div className="bg-[#050A09]/95 backdrop-blur-md border-b border-white/[0.08] px-3 sm:px-6 py-1.5 text-center">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] sm:text-xs text-zinc-300">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            D-U-N-S® Registered
          </span>
          <span className="hidden sm:inline">
            Shipping Next.js, Flutter &amp; GenAI products for US, Australia &amp; India startups
          </span>
          <span className="sm:hidden">US, AU &amp; India Startup Engineering</span>
          <Link
            href="/pricing-calculator"
            className="font-semibold text-emerald-400 hover:text-emerald-300 underline underline-offset-2"
          >
            Estimate Project →
          </Link>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="px-3 sm:px-6 pt-2.5 pointer-events-none">
        <nav
          className={`pointer-events-auto mx-auto max-w-6xl rounded-2xl transition-all duration-300 ${
            isScrolled
              ? 'apple-glass shadow-2xl shadow-black/60 px-4 sm:px-6 py-2.5'
              : 'bg-black/55 backdrop-blur-xl border border-white/[0.08] px-4 sm:px-6 py-3'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <Image
                src="/ufdev.llc.png"
                alt="UFDevs LLC Logo"
                width={132}
                height={34}
                className="h-8 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-7">
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div key={link.name} className="relative group">
                    <Link
                      href={link.path}
                      className={`inline-flex items-center gap-1 text-sm font-medium transition-colors ${
                        pathname?.startsWith(link.path)
                          ? 'text-white'
                          : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {link.name}
                      <FiChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                    </Link>
                    <div className="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="w-60 rounded-2xl apple-glass p-2 shadow-2xl">
                        {link.subItems.map((sub) => (
                          <Link
                            key={sub.path}
                            href={sub.path}
                            className="block px-3.5 py-2.5 rounded-xl text-sm text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.name}
                    href={link.path}
                    className={`text-sm font-medium transition-colors ${
                      pathname === link.path || (link.path === '/blog' && pathname?.startsWith('/blog'))
                        ? 'text-emerald-400'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              )}
            </div>

            {/* Right CTA + Mobile Toggle */}
            <div className="flex items-center gap-2.5">
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-500 text-black text-xs font-semibold tracking-tight hover:bg-emerald-400 transition-all hover:scale-[1.02]"
              >
                Start a Project
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              <button
                type="button"
                aria-label="Toggle Menu"
                onClick={() => setIsOpen((prev) => !prev)}
                className="md:hidden p-2 rounded-xl bg-white/[0.06] text-zinc-200 hover:bg-white/[0.12] transition-colors"
              >
                {isOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="md:hidden overflow-hidden"
              >
                <div className="pt-4 pb-2 mt-3 border-t border-white/[0.08] space-y-1">
                  {navLinks.map((link) =>
                    link.dropdown ? (
                      <div key={link.name}>
                        <button
                          type="button"
                          onClick={() => setServicesOpen((prev) => !prev)}
                          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-200 hover:bg-white/[0.06]"
                        >
                          <span>{link.name}</span>
                          <FiChevronDown
                            className={`w-4 h-4 transition-transform ${
                              servicesOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {servicesOpen && (
                          <div className="pl-4 space-y-1 mt-1">
                            {link.subItems.map((sub) => (
                              <Link
                                key={sub.path}
                                href={sub.path}
                                className="block px-3 py-2 rounded-lg text-xs text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        key={link.name}
                        href={link.path}
                        className="block px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-200 hover:bg-white/[0.06]"
                      >
                        {link.name}
                      </Link>
                    )
                  )}
                  <Link
                    href="/contact"
                    className="mt-2 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-emerald-500 text-black text-sm font-semibold"
                  >
                    Start a Project
                    <FiArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
