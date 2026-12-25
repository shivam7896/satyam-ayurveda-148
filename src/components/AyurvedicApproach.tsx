import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MEDIA } from '../data/siteContent';

const PRINCIPLES = [
  {
    index: 'I',
    title: 'Balance Over Suppression',
    body: 'Classical Ayurveda approaches lower-back and nerve-related discomfort through the lens of Vata balance—supporting steadiness, warmth, and nourishment rather than isolated quick fixes.',
  },
  {
    index: 'II',
    title: 'Respect for the Whole Pathway',
    body: 'Daily mobility reflects posture, rest, nourishment, and consistent routine. Botanical formulations are designed to sit thoughtfully alongside clinical awareness and guided movement.',
  },
  {
    index: 'III',
    title: 'Modern Formulation Discipline',
    body: 'Traditional herb preparation paired with contemporary expectations for transparency, clear sourcing, batch accountability, and honest communication.',
  },
];

export const AyurvedicApproach: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-4%', '5%']);

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="relative bg-[#F6F2E9] pt-28 md:pt-40 lg:pt-48 pb-24 md:pb-36 overflow-hidden"
    >
      {/* Editorial Intro */}
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="eyebrow text-[#85847B] mb-6"
          >
            The Ayurvedic Approach
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-editorial text-[clamp(2.5rem,4.8vw,4.35rem)] font-light leading-[1.06] tracking-[-0.015em] text-[#292A25]"
          >
            Ancient Wisdom. A{' '}
            <em className="italic font-light text-[#123D2D]">Thoughtful</em>{' '}
            Approach to Wellness.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.12 }}
            className="mt-8 max-w-xl text-[15px] md:text-[16px] leading-[1.8] font-light text-[#292A25]/78"
          >
            Explore the traditional principles of Ayurveda and the quiet
            philosophy behind our formulation—bridging anatomical understanding
            with time-honored botanical stewardship.
          </motion.p>
        </div>
      </div>

      {/* Full-Width Botanical Composition */}
      <div className="mt-16 md:mt-24 w-full relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-0 md:px-12 lg:px-16">
          <div className="relative aspect-[16/9] max-h-[720px] w-full overflow-hidden bg-[#D8CCB8]">
            <motion.img
              style={{ y: imageY }}
              src={MEDIA.ayurvedicBotanical}
              alt="Modern Ayurvedic botanical still life with forest-green ceramic vessel, brass mortar and pestle, dried medicinal roots, and natural resin on travertine stone"
              className="w-full h-[112%] -top-[6%] relative object-cover object-center"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Three Spacious Philosophy Columns */}
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:px-16 mt-20 md:mt-28">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 border-t border-[#292A25]/12 pt-12 md:pt-16">
          {PRINCIPLES.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.85,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col"
            >
              <span className="font-serif-editorial italic text-xl text-[#85847B] mb-5">
                {item.index}.
              </span>
              <h3 className="font-serif-editorial text-2xl lg:text-[28px] font-light text-[#123D2D] leading-snug mb-4">
                {item.title}
              </h3>
              <p className="text-[14px] md:text-[15px] leading-[1.8] font-light text-[#292A25]/76 max-w-sm">
                {item.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
