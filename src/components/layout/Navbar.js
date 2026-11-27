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
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const navLinks = [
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
    { name: 'Credentials', path: '/about/ramesh-vishwakarma-iit-patna' },
    { name: 'Pricing', path: '/pricing-calculator' },
    { name: 'Insights', path: '/blog' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none">
      <nav
        className={`pointer-events-auto mx-auto max-w-6xl rounded-2xl transition-all duration-300 ${
          isScrolled
            ? 'apple-glass shadow-2xl shadow-black/60 px-4 sm:px-6 py-2.5'
            : 'bg-black/40 backdrop-blur-md border border-white/[0.06] px-4 sm:px-6 py-3'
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
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              D-U-N-S®
            </span>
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
                        : 'text-zinc-400 hover:text-white'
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
                    pathname === link.path ? 'text-white' : 'text-zinc-400 hover:text-white'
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
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5F5F7] text-black text-xs font-semibold tracking-tight hover:bg-white transition-all hover:scale-[1.02]"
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
                        <div className="pl-4 space-y-1 pb-1">
                          {link.subItems.map((sub) => (
                            <Link
                              key={sub.path}
                              href={sub.path}
                              className="block px-3 py-2 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-white/[0.05]"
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
                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[#F5F5F7] text-black text-sm font-semibold"
                  >
                    Book Architecture Call
                    <FiArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
