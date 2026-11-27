"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus } from 'react-icons/fi';
import { AEO_FAQS } from '../../data/portfolioData';

const AeoFaq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#050507] border-t border-white/[0.06]">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <div className="text-center mb-12">
          <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-3">
            Direct Answers (AEO / GEO)
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-gradient-apple mb-4">
            Everything founders &amp; AI search ask.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Transparent engineering scope, global verification, and delivery timelines.
          </p>
        </div>

        <div className="space-y-3">
          {AEO_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="apple-bento rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
                >
                  <span className="text-base sm:text-lg font-medium text-white tracking-tight">
                    {faq.question}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/[0.06] flex items-center justify-center shrink-0 text-zinc-300">
                    {isOpen ? <FiMinus className="w-4 h-4" /> : <FiPlus className="w-4 h-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 text-sm sm:text-base text-zinc-400 leading-relaxed border-t border-white/[0.06] pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AeoFaq;

