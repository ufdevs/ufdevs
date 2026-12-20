"use client";

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import Footer from './Footer';

gsap.registerPlugin(ScrollTrigger);

const Layout = ({ children }) => {
  const pathname = usePathname();
  const mainRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Transform-only reveals so content is never hidden before JS runs (protects LCP).
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.apple-bento, [data-reveal]', mainRef.current).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 16 },
          {
            y: 0,
            duration: 0.5,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 96%', once: true },
          }
        );
      });

      gsap.utils.toArray('[data-parallax]', mainRef.current).forEach((el) => {
        const speed = Number(el.getAttribute('data-parallax')) || 30;
        gsap.fromTo(
          el,
          { y: -speed },
          {
            y: speed,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
          }
        );
      });

      ScrollTrigger.refresh();
    });

    return () => mm.revert();
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-obsidian-950">
      <Navbar />
      <main id="main" ref={mainRef} className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
