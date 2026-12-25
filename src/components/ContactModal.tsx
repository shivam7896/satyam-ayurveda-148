import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  defaultSubject?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  open,
  onClose,
  defaultSubject = 'Product & Consultation Inquiry',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleResetAndClose}
            className="fixed inset-0 z-50 bg-[#181B18]/50 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 max-w-lg mx-auto bg-[#FAF9F5] border border-[#292A25]/10 p-8 md:p-12"
            role="dialog"
            aria-modal="true"
            aria-label="Contact us"
          >
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close contact dialog"
              className="absolute top-6 right-6 p-2 text-[#292A25]/60 hover:text-[#123D2D] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.3} />
            </button>

            {submitted ? (
              <div className="py-10 text-center space-y-5">
                <div className="w-12 h-12 rounded-full bg-[#123D2D]/10 text-[#123D2D] flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif-editorial text-3xl font-light text-[#292A25]">
                  Inquiry Received
                </h3>
                <p className="text-sm leading-relaxed text-[#292A25]/70 max-w-sm mx-auto">
                  Thank you, {name || 'guest'}. This demo form captured your
                  message locally—connect your preferred CRM or email endpoint
                  before launch.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-4 rounded-full bg-[#123D2D] text-[#FAF9F5] px-8 py-3 text-[11px] tracking-[0.16em] uppercase hover:bg-[#234A38] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <p className="eyebrow text-[#85847B] text-[10px] mb-3">
                  {defaultSubject}
                </p>
                <h2 className="font-serif-editorial text-3xl md:text-4xl font-light text-[#292A25]">
                  Begin a Quiet{' '}
                  <em className="italic text-[#123D2D]">Conversation.</em>
                </h2>
                <p className="mt-3 text-[13px] leading-relaxed text-[#85847B]">
                  For formulation details, practitioner inquiries, or launch
                  notifications. Direct email: {SITE_CONFIG.contactEmail}
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block eyebrow text-[10px] text-[#85847B] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-transparent border-b border-[#292A25]/25 py-2.5 text-sm text-[#292A25] focus:outline-none focus:border-[#123D2D] transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block eyebrow text-[10px] text-[#85847B] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent border-b border-[#292A25]/25 py-2.5 text-sm text-[#292A25] focus:outline-none focus:border-[#123D2D] transition-colors"
                      placeholder="you@domain.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block eyebrow text-[10px] text-[#85847B] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-transparent border-b border-[#292A25]/25 py-2.5 text-sm text-[#292A25] focus:outline-none focus:border-[#123D2D] transition-colors resize-none"
                      placeholder="How may we assist you?"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#123D2D] text-[#FAF9F5] py-4 text-[11px] tracking-[0.16em] uppercase hover:bg-[#234A38] transition-colors cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
