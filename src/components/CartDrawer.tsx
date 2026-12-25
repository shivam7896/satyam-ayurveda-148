import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ArrowRight } from 'lucide-react';
import { MEDIA, PRODUCT_DATA } from '../data/siteContent';

export interface CartItem {
  id: string;
  name: string;
  priceDisplay: string;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedInquiry: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedInquiry,
}) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#181B18]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[440px] bg-[#FAF9F5] border-l border-[#292A25]/10 flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
          >
            <div className="px-8 py-7 border-b border-[#292A25]/10 flex items-center justify-between">
              <div>
                <p className="eyebrow text-[#85847B] text-[10px]">Selection</p>
                <h2 className="font-serif-editorial text-2xl text-[#292A25] font-light mt-0.5">
                  Your Wellness Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="p-2 text-[#292A25]/70 hover:text-[#123D2D] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.3} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-8">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="font-serif-editorial italic text-2xl text-[#85847B]">
                    Your bag is currently empty.
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#85847B] max-w-xs">
                    Explore our Ayurvedic formulation when you are ready to
                    reserve or inquire about launch availability.
                  </p>
                </div>
              ) : (
                <div className="space-y-8">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-5 pb-8 border-b border-[#292A25]/10"
                    >
                      <div className="w-20 h-24 bg-[#EFE9DC] overflow-hidden shrink-0">
                        <img
                          src={MEDIA.productBottle}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-serif-editorial text-xl text-[#292A25] leading-snug">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              className="text-[10px] tracking-[0.12em] uppercase text-[#85847B] hover:text-[#123D2D] cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                          <p className="text-xs text-[#85847B] mt-1">
                            {item.priceDisplay}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          <div className="inline-flex items-center border border-[#292A25]/15 rounded-full">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="px-3 py-1.5 text-[#292A25]/70 hover:text-[#123D2D] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs text-[#292A25]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              aria-label="Increase quantity"
                              className="px-3 py-1.5 text-[#292A25]/70 hover:text-[#123D2D] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="px-8 py-7 border-t border-[#292A25]/10 bg-[#F6F2E9]/70 space-y-5">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow text-[10px] text-[#85847B]">
                  Subtotal
                </span>
                <span className="font-serif-editorial text-xl text-[#292A25]">
                  {items.length > 0 ? PRODUCT_DATA.priceDisplay : '—'}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed text-[#85847B]">
                Live checkout activates once verified pricing, licensing, and
                confirmed packaging details are finalized.
              </p>
              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => {
                  onClose();
                  onProceedInquiry();
                }}
                className="w-full rounded-full bg-[#123D2D] text-[#FAF9F5] py-4 px-6 text-[11px] tracking-[0.16em] uppercase flex items-center justify-center gap-2 hover:bg-[#234A38] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                Request Order / Launch Inquiry
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
