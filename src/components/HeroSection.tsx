import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { MEDIA } from '../data/siteContent';

interface HeroSectionProps {
  onDiscoverApproach: () => void;
  onExploreProduct: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onDiscoverApproach,
  onExploreProduct,
}) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-[#1e241f]"
    >
      {/* Full-Screen Architectural Background Image */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0.9 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <img
          src={MEDIA.heroClinic}
          alt="Serene private wellness clinic interior with warm beige stone walls, deep forest-green architectural paneling, and soft natural daylight"
          className="w-full h-full object-cover object-center"
        />
        {/* Subtle directional scrim for typography readability — avoids flat green gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(18, 22, 18, 0.68) 0%, rgba(18, 22, 18, 0.42) 45%, rgba(18, 22, 18, 0.14) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(18, 22, 18, 0.34) 0%, rgba(18, 22, 18, 0) 28%, rgba(18, 22, 18, 0.36) 100%)',
          }}
        />
      </motion.div>

      {/* Editorial Content — positioned slightly left of center with generous negative space */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-28 pb-24">
        <div className="max-w-2xl lg:ml-[4%]">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow text-[#D8CCB8] mb-7 md:mb-8"
          >
            Private Ayurvedic Mobility Care
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-editorial text-[clamp(2.75rem,6vw,5.4rem)] font-light leading-[1.04] tracking-[-0.015em] text-[#FAF9F5]"
          >
            Restore Your Movement.
            <br />
            Rediscover Your{' '}
            <em className="italic font-light text-[#E9DFCE]">Freedom.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 md:mt-10 max-w-md text-[15px] md:text-[16px] leading-[1.75] font-light text-[#FAF9F5]/82"
          >
            Understanding sciatica, exploring the Ayurvedic approach, and
            discovering a thoughtful path toward better everyday mobility.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 md:mt-12 flex flex-wrap items-center gap-4 md:gap-5"
          >
            <button
              type="button"
              onClick={onDiscoverApproach}
              className="rounded-full bg-[#123D2D] text-[#FAF9F5] px-8 py-4 text-[11px] tracking-[0.16em] uppercase font-normal hover:bg-[#234A38] transition-colors duration-500 cursor-pointer border border-[#FAF9F5]/12"
            >
              Discover Our Approach
            </button>

            <button
              type="button"
              onClick={onExploreProduct}
              className="group inline-flex items-center gap-2 rounded-full bg-transparent text-[#FAF9F5] px-7 py-4 text-[11px] tracking-[0.16em] uppercase font-light border border-[#FAF9F5]/38 hover:border-[#FAF9F5] hover:bg-[#FAF9F5]/8 transition-all duration-500 cursor-pointer"
            >
              Explore the Product
              <ArrowDownRight
                className="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                strokeWidth={1.5}
              />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="hidden md:flex absolute bottom-9 left-16 z-10 items-center gap-4 text-[#FAF9F5]/60"
      >
        <span className="block w-10 h-[1px] bg-[#D8CCB8]/60" />
        <span className="eyebrow text-[10px] text-[#D8CCB8]/80">
          Scroll to understand
        </span>
      </motion.div>
    </section>
  );
};
