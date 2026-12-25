import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { UnderstandingSciatica } from './components/UnderstandingSciatica';
import { SpineExperience } from './components/SpineExperience';
import { AyurvedicApproach } from './components/AyurvedicApproach';
import { IngredientsSection } from './components/IngredientsSection';
import { ProductShowcase } from './components/ProductShowcase';
import { TrustSection } from './components/TrustSection';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { ContactModal } from './components/ContactModal';
import { PRODUCT_DATA } from './data/siteContent';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState(
    'Product & Consultation Inquiry'
  );
  const [justAdded, setJustAdded] = useState(false);

  // Sync Lenis smooth scroll tightly with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger measurements once images/fonts settle
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 600);

    return () => {
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause smooth scrolling when overlays are open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (cartOpen || contactOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [cartOpen, contactOpen]);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.3 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleAddToCart = useCallback(() => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === PRODUCT_DATA.id);
      if (existing) {
        return prev.map((item) =>
          item.id === PRODUCT_DATA.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: PRODUCT_DATA.id,
          name: PRODUCT_DATA.name,
          priceDisplay: PRODUCT_DATA.priceDisplay,
          quantity: 1,
        },
      ];
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  }, []);

  const handleBuyNow = useCallback(() => {
    handleAddToCart();
    setCartOpen(true);
  }, [handleAddToCart]);

  const handleUpdateQuantity = useCallback((id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F6F2E9] text-[#292A25]">
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenContact={() => {
          setContactSubject('Product & Consultation Inquiry');
          setContactOpen(true);
        }}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroSection
          onDiscoverApproach={() => scrollToSection('approach')}
          onExploreProduct={() => scrollToSection('product')}
        />

        <UnderstandingSciatica />

        <SpineExperience />

        <AyurvedicApproach />

        <IngredientsSection />

        <ProductShowcase
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          justAdded={justAdded}
        />

        <TrustSection />

        <FinalCtaFooter
          onExploreProduct={() => scrollToSection('product')}
          onAddToCart={handleBuyNow}
          onOpenContact={() => {
            setContactSubject('Product & Consultation Inquiry');
            setContactOpen(true);
          }}
          onNavigate={scrollToSection}
        />
      </main>

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedInquiry={() => {
          setContactSubject('Order Reservation / Launch Inquiry');
          setContactOpen(true);
        }}
      />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        defaultSubject={contactSubject}
      />
    </div>
  );
}

export default App;
