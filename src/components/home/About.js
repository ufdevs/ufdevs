"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiArrowUpRight, FiExternalLink, FiShield, FiAward } from 'react-icons/fi';
import { CREDENTIALS_AND_AWARDS } from '../../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#050507] border-t border-white/[0.06]">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Founder + Team Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-3">
              Verified Authority &amp; Leadership
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-gradient-apple mb-5">
              IIT Patna precision. Global enterprise trust.
            </h2>
            <p className="text-base text-zinc-300 leading-relaxed mb-4">
              Led by{' '}
              <Link
                href="/about/ramesh-vishwakarma-iit-patna"
                className="text-emerald-400 hover:underline font-medium"
              >
                Ramesh Vishwakarma
              </Link>{' '}
              (BS CS &amp; Data Analytics at IIT Patna, Student Technical Council member, and multi-time IIT Patna engineering winner), UFDevs LLC combines academic rigor with rapid startup execution.
            </p>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-7">
              As an officially <strong className="text-zinc-200">D-U-N-S® registered</strong> organization and{' '}
              <strong className="text-zinc-200">Medblocks × NHA HL7 FHIR® certified</strong> specialist team, we give US, Australian, and Indian founders verifiable engineering credibility from day one.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/about/ramesh-vishwakarma-iit-patna"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5F5F7] text-black text-xs font-semibold hover:bg-white transition-all"
              >
                Founder Profile <FiArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="https://medblocks.com/certificates/92dc991d-9d39-4f46-8790-390353c1d203"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full apple-glass text-zinc-200 text-xs font-medium hover:bg-white/[0.1] transition-all"
              >
                <FiShield className="w-3.5 h-3.5 text-emerald-400" />
                Verify FHIR® Certificate
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="relative apple-bento rounded-3xl p-2 overflow-hidden">
              <img
                src="/ufdevsteam.jpeg"
                alt="UFDevs Engineering Team led by Ramesh Vishwakarma"
                className="w-full h-72 sm:h-80 object-cover rounded-2xl"
              />
              <div className="absolute bottom-5 left-5 right-5 apple-glass rounded-2xl p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                    UFDevs LLC
                  </div>
                  <div className="text-sm font-medium text-white">
                    Mumbai HQ • Serving US, Australia &amp; India
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-lg font-semibold text-white">₹5 Cr</div>
                  <div className="text-[11px] text-zinc-400">Valuation</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Awards, D-U-N-S & Credentials Bento Grid */}
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white flex items-center gap-2">
            <FiAward className="text-emerald-400 w-5 h-5" />
            Verified Awards &amp; Credentials
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CREDENTIALS_AND_AWARDS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`apple-bento rounded-3xl overflow-hidden flex flex-col justify-between ${
                item.id === 'duns' ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              {item.image && (
                <div className="relative h-48 bg-zinc-950 overflow-hidden border-b border-white/[0.06]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/75 backdrop-blur-md text-emerald-300 border border-emerald-500/30">
                    {item.badge}
                  </span>
                </div>
              )}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {!item.image && (
                    <span className="inline-block mb-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      {item.badge}
                    </span>
                  )}
                  <h4 className="text-lg font-semibold text-white mb-1">{item.title}</h4>
                  <div className="text-xs text-emerald-400 font-medium mb-3">{item.subtitle}</div>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-emerald-400 transition-colors"
                  >
                    {item.linkLabel} <FiExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-xs font-medium text-emerald-400">{item.linkLabel}</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
