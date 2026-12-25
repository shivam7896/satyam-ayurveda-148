import React from 'react';
import { motion } from 'framer-motion';
import { TRUST_PILLARS } from '../data/siteContent';

export const TrustSection: React.FC = () => {
  return (
    <section
      id="trust"
      className="relative bg-[#FAF9F5] py-28 md:py-36 lg:py-44 border-t border-[#292A25]/8"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
          {/* Left Sticky Heading */}
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75 }}
              className="eyebrow text-[#85847B] mb-5"
            >
              Quality &amp; Verification
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-editorial text-[clamp(2.35rem,4.2vw,3.85rem)] font-light leading-[1.08] tracking-[-0.015em] text-[#292A25]"
            >
              Trust Begins With{' '}
              <em className="italic font-light text-[#123D2D]">
                Transparency.
              </em>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, delay: 0.12 }}
              className="mt-7 text-[15px] leading-[1.8] font-light text-[#292A25]/76 max-w-md"
            >
              Healthcare deserves restraint and evidence. We do not publish
              unverified endorsements, fabricated certifications, or promised
              clinical cures—every compliance detail below is structured for
              authentic, verifiable documentation.
            </motion.p>
          </div>

          {/* Right Minimal Ledger */}
          <div className="lg:col-span-7 divide-y divide-[#292A25]/12 border-t border-b border-[#292A25]/12">
            {TRUST_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.8,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="py-9 md:py-11 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-start"
              >
                <span className="sm:col-span-2 font-serif-editorial italic text-xl text-[#85847B]">
                  {pillar.number}
                </span>
                <div className="sm:col-span-10">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                    <h3 className="font-serif-editorial text-2xl md:text-[26px] font-light text-[#123D2D]">
                      {pillar.title}
                    </h3>
                    <span className="eyebrow text-[9px] text-[#85847B] border-b border-[#D8CCB8] pb-0.5">
                      {pillar.status}
                    </span>
                  </div>
                  <p className="text-[14px] md:text-[15px] leading-[1.78] font-light text-[#292A25]/75 max-w-xl">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Honest Testimonials Slot */}
            <div className="py-9 md:py-11 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-start">
              <span className="sm:col-span-2 font-serif-editorial italic text-xl text-[#85847B]">
                05
              </span>
              <div className="sm:col-span-10">
                <h3 className="font-serif-editorial text-2xl md:text-[26px] font-light text-[#123D2D] mb-2">
                  Verified Customer Reflections
                </h3>
                <p className="text-[14px] leading-[1.78] font-light italic text-[#85847B] max-w-xl">
                  Genuine customer experiences will be published here after
                  product release and verified review collection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
