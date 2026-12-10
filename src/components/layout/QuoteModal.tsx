import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Phone, Send, ShieldCheck, Sparkles, X } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';
import { INDUSTRIAL_EASE } from '../motion/MotionPrimitives';

interface QuoteModalProps {
  isOpen: boolean;
  initialProduct?: string;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, initialProduct, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [product, setProduct] = useState(initialProduct || '');
  const [requirement, setRequirement] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialProduct) setProduct(initialProduct);
    setSubmitted(false);
  }, [initialProduct, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Request Factory Quote"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: INDUSTRIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl bg-[#11151E] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            <div className="h-1.5 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-300" />
            <button
              onClick={onClose}
              aria-label="Close quote modal"
              className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-4"
                >
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Enquiry Logged Successfully!
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed max-w-sm mx-auto">
                    Thank you, <span className="text-white font-semibold">{name || 'Valued Buyer'}</span>. Mr.{' '}
                    {COMPANY_INFO.manager} & our Coimbatore sales team will contact you shortly with factory-direct pricing
                    {product ? ` for ${product}` : ''}.
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={`tel:${COMPANY_INFO.phone}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-semibold text-sm"
                    >
                      <Phone className="w-4 h-4" />
                      Call Now: {COMPANY_INFO.phone}
                    </a>
                    <button
                      onClick={onClose}
                      className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 text-sm font-medium cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              ) : (
                <>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono mb-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    FACTORY-DIRECT QUOTE
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Tell Us What You Are Looking For
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Fast quote from J.P.S. Industries, Coimbatore • 100% Response Rating
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Machine / Requirement
                      </label>
                      <input
                        type="text"
                        required
                        value={product}
                        onChange={(e) => setProduct(e.target.value)}
                        placeholder="e.g., Commercial Tilting Wet Grinder 20L / Rotary Roaster"
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 focus:border-amber-400 focus:outline-none text-sm text-white placeholder:text-slate-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your name"
                          className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 focus:border-amber-400 focus:outline-none text-sm text-white placeholder:text-slate-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Phone / WhatsApp (+91)
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 focus:border-amber-400 focus:outline-none text-sm text-white placeholder:text-slate-500 font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Capacity, Phase & Application Details
                      </label>
                      <textarea
                        rows={3}
                        value={requirement}
                        onChange={(e) => setRequirement(e.target.value)}
                        placeholder="Describe required capacity (kg/L), single/three phase, quantity, and delivery city..."
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 focus:border-amber-400 focus:outline-none text-sm text-white placeholder:text-slate-500 resize-none"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                        <ShieldCheck className="w-4 h-4" />
                        GST Verified Manufacturer
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-semibold text-sm shadow-lg hover:brightness-105 transition-all cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        Send Enquiry
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
