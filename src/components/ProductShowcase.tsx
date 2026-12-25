import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { MEDIA, PRODUCT_DATA } from '../data/siteContent';

interface ProductShowcaseProps {
  onAddToCart: () => void;
  onBuyNow: () => void;
  justAdded: boolean;
}

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  onAddToCart,
  onBuyNow,
  justAdded,
}) => {
  return (
    <section
      id="product"
      className="relative bg-[#F6F2E9] py-28 md:py-40 lg:py-48 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          {/* Left: Large Studio Product Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[3/4] w-full max-w-[580px] overflow-hidden bg-[#E9E0CF]">
              <img
                src={MEDIA.productBottle}
                alt="Minimalist dark forest-green apothecary glass bottle on a honed travertine stone plinth in natural daylight"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </div>
            <p className="mt-4 eyebrow text-[10px] text-[#85847B]">
              Representative vessel · Replace with confirmed final packaging
            </p>
          </motion.div>

          {/* Right: Editorial Product Details */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pl-6 max-w-xl"
          >
            <p className="eyebrow text-[#85847B] mb-5">
              Signature Formulation
            </p>

            <h2 className="font-serif-editorial text-[clamp(2.35rem,4vw,3.65rem)] font-light leading-[1.08] tracking-[-0.015em] text-[#292A25]">
              {PRODUCT_DATA.name}
            </h2>

            <p className="mt-4 font-serif-editorial italic text-xl md:text-2xl font-light text-[#123D2D]">
              {PRODUCT_DATA.subtitle}
            </p>

            <p className="mt-7 text-[15px] leading-[1.8] font-light text-[#292A25]/80">
              {PRODUCT_DATA.description}
            </p>

            {/* Minimal Specification Ledger */}
            <dl className="mt-10 border-t border-[#292A25]/14 divide-y divide-[#292A25]/10">
              {PRODUCT_DATA.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
                >
                  <dt className="eyebrow text-[10px] text-[#85847B] shrink-0">
                    {spec.label}
                  </dt>
                  <dd className="text-[14px] font-light text-[#292A25]/88 sm:text-right">
                    {spec.value}
                  </dd>
                </div>
              ))}
              <div className="py-5 flex items-baseline justify-between gap-6">
                <dt className="eyebrow text-[10px] text-[#85847B]">Price</dt>
                <dd className="font-serif-editorial text-2xl text-[#123D2D]">
                  {PRODUCT_DATA.priceDisplay}
                </dd>
              </div>
            </dl>

            {/* Actions */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={onAddToCart}
                className="flex-1 rounded-full bg-[#123D2D] text-[#FAF9F5] px-8 py-4 text-[11px] tracking-[0.16em] uppercase hover:bg-[#234A38] transition-colors duration-400 flex items-center justify-center gap-2 cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check className="w-3.5 h-3.5" strokeWidth={1.8} />
                    Added to Bag
                  </>
                ) : (
                  'Add to Cart'
                )}
              </button>

              <button
                type="button"
                onClick={onBuyNow}
                className="flex-1 rounded-full bg-transparent text-[#123D2D] border border-[#123D2D]/35 hover:border-[#123D2D] hover:bg-[#123D2D]/5 px-8 py-4 text-[11px] tracking-[0.16em] uppercase transition-all duration-400 cursor-pointer"
              >
                Buy Now
              </button>
            </div>

            <p className="mt-6 text-[11px] leading-[1.65] text-[#85847B]">
              {PRODUCT_DATA.disclaimer}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
