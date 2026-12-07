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
    const ctx = gsap.context(() => {
      // Smooth page-level entrance transition on every route
      if (mainRef.current) {
        gsap.fromTo(
          mainRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
        );
      }

      // Global ScrollTrigger reveal for bento cards & sections across all pages (never leaves cards invisible)
      const bentoCards = gsap.utils.toArray('.apple-bento');
      bentoCards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: 20, scale: 0.985 },
          {
            y: 0,
            scale: 1,
            duration: 0.5,
            delay: Math.min((idx % 3) * 0.05, 0.15),
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
              once: true,
            },
          }
        );
      });

      // Global subtle parallax for any [data-parallax] elements
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const speed = Number(el.getAttribute('data-parallax')) || 30;
        gsap.fromTo(
          el,
          { y: -speed },
          {
            y: speed,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      });

      ScrollTrigger.refresh();
    }, mainRef);

    return () => ctx.revert();
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main ref={mainRef} className="flex-grow will-change-transform">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
