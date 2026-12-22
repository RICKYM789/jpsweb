import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, CheckCircle2, Copy, Phone, X } from 'lucide-react';
import { buildWhatsAppMessage, buildWhatsAppUrl, COMPANY_INFO } from '../../data/company';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { INDUSTRIAL_EASE } from '../motion/MotionPrimitives';

interface QuoteModalProps {
  isOpen: boolean;
  initialProduct?: string;
  onClose: () => void;
}

const PHASE_OPTIONS = ['Single Phase (220V)', 'Three Phase (440V)', 'Gas / LPG', 'Not Sure'];

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, initialProduct, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [product, setProduct] = useState(initialProduct || '');
  const [capacity, setCapacity] = useState('');
  const [phase, setPhase] = useState('');
  const [requirement, setRequirement] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialProduct) setProduct(initialProduct);
    setSubmitted(false);
    setCopied(false);
  }, [initialProduct, isOpen]);

  const enquiryPayload = {
    product: product.trim() || undefined,
    capacity: capacity.trim() || undefined,
    phase: phase || undefined,
    name: name.trim() || undefined,
    phone: phone.trim() || undefined,
    message: requirement.trim() || undefined,
  };

  const whatsappUrl = buildWhatsAppUrl(enquiryPayload);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage(enquiryPayload));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          data-lenis-prevent
          className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <div className="min-h-full flex items-center justify-center p-4 py-8">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="WhatsApp Factory Quote Builder"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.3, ease: INDUSTRIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-[#11151E] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.8)] overflow-hidden"
            >
              <div className="h-1.5 bg-gradient-to-r from-emerald-400 via-amber-400 to-orange-500" />
              <button
                onClick={onClose}
                aria-label="Close quote modal"
                className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div data-lenis-prevent className="p-6 sm:p-8 overscroll-contain">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-4 space-y-4"
                >
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    WhatsApp Enquiry Ready!
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed max-w-sm mx-auto">
                    Your structured quotation request for{' '}
                    <span className="text-white font-semibold">
                      {product || 'J.P.S. Machinery'}
                    </span>{' '}
                    has been prepared for WhatsApp{' '}
                    <span className="font-mono text-emerald-400">
                      ({COMPANY_INFO.whatsappDisplay})
                    </span>
                    .
                  </p>
                  <div className="pt-2 flex flex-col gap-2.5">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      Continue in WhatsApp
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <div className="flex gap-2.5">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-medium cursor-pointer"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? 'Copied!' : 'Copy Enquiry'}
                      </button>
                      <a
                        href={`tel:${COMPANY_INFO.phone}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-mono"
                      >
                        <Phone className="w-3.5 h-3.5 text-amber-400" />
                        Call {COMPANY_INFO.phone}
                      </a>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-3">
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    INSTANT WHATSAPP QUOTE • {COMPANY_INFO.whatsappDisplay}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Enquire via WhatsApp
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Get factory-direct pricing from J.P.S. Industries, Coimbatore directly on WhatsApp.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Machine / Product *
                      </label>
                      <input
                        type="text"
                        required
                        value={product}
                        onChange={(e) => setProduct(e.target.value)}
                        placeholder="e.g., Commercial Tilting Wet Grinder 20L / Rotary Roaster"
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 focus:border-emerald-400 focus:outline-none text-sm text-white placeholder:text-slate-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your name"
                          className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 focus:border-emerald-400 focus:outline-none text-sm text-white placeholder:text-slate-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Your Mobile / City
                        </label>
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXX XXXXX / City"
                          className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 focus:border-emerald-400 focus:outline-none text-sm text-white placeholder:text-slate-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Capacity / Quantity
                        </label>
                        <input
                          type="text"
                          value={capacity}
                          onChange={(e) => setCapacity(e.target.value)}
                          placeholder="e.g., 20 Litre / 50 kg, 1 Unit"
                          className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 focus:border-emerald-400 focus:outline-none text-sm text-white placeholder:text-slate-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Power / Fuel
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {PHASE_OPTIONS.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setPhase(phase === opt ? '' : opt)}
                              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                                phase === opt
                                  ? 'bg-emerald-500 text-slate-950 font-bold'
                                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Additional Notes (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={requirement}
                        onChange={(e) => setRequirement(e.target.value)}
                        placeholder="Application, export/shipping preference, or custom specs..."
                        className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 focus:border-emerald-400 focus:outline-none text-sm text-white placeholder:text-slate-500 resize-none"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                      <a
                        href={`tel:${COMPANY_INFO.phone}`}
                        className="text-xs font-mono text-slate-400 hover:text-amber-400 transition-colors"
                      >
                        Or Call: {COMPANY_INFO.phone}
                      </a>
                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-[0_0_24px_rgba(16,185,129,0.35)] transition-all cursor-pointer"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Send on WhatsApp</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                </>
              )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
