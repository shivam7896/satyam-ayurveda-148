import React from 'react';
import { motion } from 'framer-motion';
import { INGREDIENTS_DATA } from '../data/siteContent';

export const IngredientsSection: React.FC = () => {
  return (
    <section
      id="ingredients"
      className="relative bg-[#FAF9F5] py-28 md:py-40 lg:py-44 border-t border-[#292A25]/8"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20 md:mb-28">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75 }}
              className="eyebrow text-[#85847B] mb-5"
            >
              Botanical Reference Library
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-editorial text-[clamp(2.35rem,4.4vw,4rem)] font-light leading-[1.08] tracking-[-0.015em] text-[#292A25]"
            >
              Rooted in{' '}
              <em className="italic font-light text-[#123D2D]">Verified</em>{' '}
              Botanicals.
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="lg:col-span-5 lg:pb-2"
          >
            <p className="text-[14px] leading-[1.8] font-light text-[#85847B] max-w-md lg:ml-auto">
              Representative classical Ayurvedic botanicals commonly studied for
              joint and mobility rituals. Update this section with your
              confirmed final formulation label prior to commercial launch.
            </p>
          </motion.div>
        </div>

        {/* Spacious Editorial 2x2 Grid — No card borders or heavy shadows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-20 md:gap-y-28">
          {INGREDIENTS_DATA.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.9,
                delay: (idx % 2) * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group flex flex-col ${idx % 2 === 1 ? 'md:mt-16' : ''}`}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFE9DC]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover object-center transition-transform duration-[1100ms] ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>

              <div className="pt-8 pb-6 border-b border-[#292A25]/12 flex-1 flex flex-col">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif-editorial text-3xl md:text-[34px] font-light text-[#123D2D]">
                    {item.name}
                  </h3>
                  <span className="font-serif-editorial italic text-[16px] text-[#85847B] shrink-0">
                    {item.latinName}
                  </span>
                </div>

                <p className="mt-4 text-[15px] leading-[1.75] font-light text-[#292A25]/82 max-w-lg">
                  {item.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#292A25]/8">
                  <div>
                    <span className="eyebrow text-[10px] text-[#85847B] block mb-2">
                      Traditional Use
                    </span>
                    <p className="text-[13px] leading-[1.68] font-light text-[#292A25]/72">
                      {item.traditionalContext}
                    </p>
                  </div>
                  <div>
                    <span className="eyebrow text-[10px] text-[#85847B] block mb-2">
                      Modern Research Note
                    </span>
                    <p className="text-[13px] leading-[1.68] font-light text-[#292A25]/72">
                      {item.scientificNote}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Compliance Footnote */}
        <p className="mt-16 text-[12px] tracking-[0.02em] text-[#85847B] max-w-2xl">
          Formulation transparency note: Botanical entries displayed above are
          editable reference monographs. Only ingredients verified on the final
          printed packaging label should be published as confirmed product
          actives.
        </p>
      </div>
    </section>
  );
};
