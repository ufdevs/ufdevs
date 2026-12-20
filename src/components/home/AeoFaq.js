"use client";

import { useState } from 'react';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { AEO_FAQS } from '../../data/portfolioData';

const AeoFaq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="faq-title" className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
            Questions founders ask first.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Short, direct answers. The same answers are published for search and AI engines.
          </p>
        </div>

        <ul className="lg:col-span-8 border-t border-white/[0.1]">
          {AEO_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <li key={faq.question} className="border-b border-white/[0.1]">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                  >
                    <span className="text-base sm:text-lg font-medium text-ink">{faq.question}</span>
                    <span className="mt-1 text-ink-muted" aria-hidden="true">
                      {isOpen ? <FiMinus className="h-4 w-4" /> : <FiPlus className="h-4 w-4" />}
                    </span>
                  </button>
                </h3>
                <div id={`faq-panel-${idx}`} hidden={!isOpen} className="pb-6 pr-10 text-[0.9375rem] sm:text-base leading-relaxed text-ink-muted">
                  {faq.answer}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default AeoFaq;
