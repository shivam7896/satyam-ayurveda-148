import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MEDIA, PRODUCT_DATA, SITE_CONFIG } from '../data/siteContent';

interface FinalCtaFooterProps {
  onExploreProduct: () => void;
  onAddToCart: () => void;
  onOpenContact: () => void;
  onNavigate: (sectionId: string) => void;
}

export const FinalCtaFooter: React.FC<FinalCtaFooterProps> = ({
  onExploreProduct,
  onAddToCart,
  onOpenContact,
  onNavigate,
}) => {
  return (
    <div className="relative bg-[#123D2D] text-[#FAF9F5]">
      {/* Final Full-Width CTA Section */}
      <section className="max-w-[1380px] mx-auto px-6 md:px-12 lg:px-16 py-28 md:py-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="eyebrow text-[#A9B7A0] mb-6">
              Everyday Mobility
            </p>
            <h2 className="font-serif-editorial text-[clamp(2.75rem,5.2vw,4.75rem)] font-light leading-[1.05] tracking-[-0.015em] text-[#FAF9F5]">
              Make Room for{' '}
              <em className="italic font-light text-[#D8CCB8]">Better</em>{' '}
              Movement.
            </h2>
            <p className="mt-8 max-w-md text-[15px] md:text-[16px] leading-[1.8] font-light text-[#FAF9F5]/78">
              Discover the formulation and learn more about our Ayurvedic
              approach—built around anatomical clarity and quiet restraint.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreProduct}
                className="rounded-full bg-[#F6F2E9] text-[#123D2D] px-8 py-4 text-[11px] tracking-[0.16em] uppercase font-normal hover:bg-[#D8CCB8] transition-colors duration-400 inline-flex items-center gap-2 cursor-pointer"
              >
                Explore the Product
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={onAddToCart}
                className="rounded-full border border-[#FAF9F5]/28 text-[#FAF9F5] hover:border-[#FAF9F5] hover:bg-[#FAF9F5]/8 px-8 py-4 text-[11px] tracking-[0.16em] uppercase font-light transition-all duration-400 cursor-pointer"
              >
                Reserve Formulation
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="aspect-[3/4] max-w-[400px] lg:ml-auto overflow-hidden bg-[#234A38]">
              <img
                src={MEDIA.productBottle}
                alt={PRODUCT_DATA.name}
                className="w-full h-full object-cover object-center opacity-92"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Elegant Footer */}
      <footer className="border-t border-[#FAF9F5]/12">
        <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:px-16 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-5">
              <div className="flex items-baseline gap-2">
                <span className="font-serif-editorial text-2xl tracking-[0.14em] text-[#FAF9F5]">
                  {SITE_CONFIG.brandMark}
                </span>
                <span className="font-serif-editorial italic text-xl text-[#D8CCB8]">
                  {SITE_CONFIG.brandSub}
                </span>
              </div>
              <p className="mt-4 text-[13px] leading-[1.75] font-light text-[#FAF9F5]/60 max-w-xs">
                {SITE_CONFIG.tagline}. Educational anatomical storytelling
                paired with thoughtful classical wellness principles.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="eyebrow text-[10px] text-[#A9B7A0] mb-5">Explore</p>
              <ul className="space-y-3 text-[13px] font-light text-[#FAF9F5]/75">
                {[
                  { label: 'Understanding Sciatica', id: 'about' },
                  { label: '3D Spine Experience', id: 'sciatica' },
                  { label: 'Our Approach', id: 'approach' },
                  { label: 'Botanical Library', id: 'ingredients' },
                  { label: 'Product', id: 'product' },
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="hover:text-[#D8CCB8] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="eyebrow text-[10px] text-[#A9B7A0] mb-5">
                Inquiries
              </p>
              <p className="text-[13px] font-light text-[#FAF9F5]/75">
                {SITE_CONFIG.contactEmail}
              </p>
              <p className="text-[12px] font-light text-[#FAF9F5]/50 mt-2">
                {SITE_CONFIG.locationNote}
              </p>
              <button
                type="button"
                onClick={onOpenContact}
                className="mt-6 text-[11px] tracking-[0.16em] uppercase text-[#D8CCB8] border-b border-[#D8CCB8]/45 pb-1 hover:border-[#D8CCB8] transition-colors cursor-pointer"
              >
                Send a Message
              </button>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-[#FAF9F5]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-light text-[#FAF9F5]/48">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights
              reserved.
            </p>
            <p className="max-w-lg sm:text-right">
              Educational disclaimer: Content on this website does not constitute
              medical advice, diagnosis, or a claim to cure any condition.
              Consult a qualified healthcare professional for persistent or
              severe symptoms.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
