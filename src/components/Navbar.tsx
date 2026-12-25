import React, { useEffect, useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE_CONFIG } from '../data/siteContent';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenContact: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'About', target: 'about' },
  { label: 'Sciatica', target: 'sciatica' },
  { label: 'Our Approach', target: 'approach' },
  { label: 'Ingredients', target: 'ingredients' },
  { label: 'Product', target: 'product' },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenContact,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 64);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (target: string) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
          scrolled
            ? 'bg-[#F6F2E9]/92 backdrop-blur-md border-b border-[#292A25]/10 py-4'
            : 'bg-transparent py-6 md:py-7'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 flex items-center justify-between">
          {/* Brand Mark */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="flex items-baseline gap-2 group focus:outline-none cursor-pointer"
            aria-label={`${SITE_CONFIG.brandName} home`}
          >
            <span
              className={`font-serif-editorial text-xl md:text-2xl tracking-[0.14em] font-medium transition-colors duration-500 ${
                scrolled ? 'text-[#123D2D]' : 'text-[#FAF9F5]'
              }`}
            >
              {SITE_CONFIG.brandMark}
            </span>
            <span
              className={`hidden sm:inline font-serif-editorial italic text-lg tracking-wide transition-colors duration-500 ${
                scrolled ? 'text-[#85847B]' : 'text-[#D8CCB8]'
              }`}
            >
              {SITE_CONFIG.brandSub}
            </span>
          </button>

          {/* Center Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-9"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => handleLinkClick(link.target)}
                className={`text-[12px] tracking-[0.1em] uppercase font-light transition-colors duration-300 relative group cursor-pointer ${
                  scrolled
                    ? 'text-[#292A25]/80 hover:text-[#123D2D]'
                    : 'text-[#FAF9F5]/85 hover:text-[#FAF9F5]'
                }`}
              >
                {link.label}
                <span
                  className={`block h-[1px] w-0 group-hover:w-full transition-all duration-500 ease-out mt-0.5 ${
                    scrolled ? 'bg-[#123D2D]' : 'bg-[#FAF9F5]'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4 md:gap-6">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className={`relative p-2 transition-colors duration-300 cursor-pointer ${
                scrolled
                  ? 'text-[#292A25] hover:text-[#123D2D]'
                  : 'text-[#FAF9F5] hover:text-[#D8CCB8]'
              }`}
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.35} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#123D2D] text-[#FAF9F5] text-[9px] font-medium flex items-center justify-center leading-none border border-[#F6F2E9]/40">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className={`hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[11px] tracking-[0.14em] uppercase font-normal transition-all duration-500 cursor-pointer ${
                scrolled
                  ? 'bg-[#123D2D] text-[#FAF9F5] hover:bg-[#234A38]'
                  : 'bg-[#123D2D]/90 text-[#FAF9F5] hover:bg-[#123D2D] border border-[#FAF9F5]/20 backdrop-blur-sm'
              }`}
            >
              Contact Us
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className={`lg:hidden p-1.5 transition-colors cursor-pointer ${
                scrolled ? 'text-[#292A25]' : 'text-[#FAF9F5]'
              }`}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#F6F2E9] pt-28 px-8 pb-12 flex flex-col justify-between lg:hidden"
          >
            <nav className="flex flex-col gap-6" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.target}
                  type="button"
                  onClick={() => handleLinkClick(link.target)}
                  className="font-serif-editorial text-4xl font-light text-[#292A25] hover:text-[#123D2D] text-left transition-colors cursor-pointer border-b border-[#292A25]/10 pb-4"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full rounded-full bg-[#123D2D] text-[#FAF9F5] py-4 text-xs tracking-[0.18em] uppercase hover:bg-[#234A38] transition-colors cursor-pointer"
              >
                Contact Us
              </button>
              <p className="text-xs text-[#85847B] text-center">
                {SITE_CONFIG.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
