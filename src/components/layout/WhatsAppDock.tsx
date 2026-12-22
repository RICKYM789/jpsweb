import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_INFO } from '../../data/company';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { INDUSTRIAL_EASE } from '../motion/MotionPrimitives';

interface WhatsAppDockProps {
  onOpenQuote: (productName?: string) => void;
}

const QUICK_TOPICS = [
  'Commercial Wet Grinder',
  'Rotary Drum Roaster',
  'Chicken Feather Machine',
  'Automatic Chapati Plant',
  'Potato Peeler / Cutting',
];

export const WhatsAppDock: React.FC<WhatsAppDockProps> = ({ onOpenQuote }) => {
  const [open, setOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [customNote, setCustomNote] = useState('');

  const waUrl = buildWhatsAppUrl({
    product: selectedTopic || undefined,
    message: customNote.trim() || undefined,
  });

  return (
    <div className="fixed bottom-5 right-5 z-[65] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label="WhatsApp Enquiry Concierge"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ duration: 0.24, ease: INDUSTRIAL_EASE }}
            className="w-[330px] sm:w-[360px] rounded-3xl bg-[#10141D]/98 backdrop-blur-2xl border border-emerald-500/30 shadow-[0_24px_70px_rgba(0,0,0,0.75)] overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-emerald-600/25 via-emerald-500/15 to-transparent border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center shadow-lg">
                  <WhatsAppIcon className="w-5 h-5" />
                  <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-300 border-2 border-[#10141D]" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-white">
                    J.P.S. WhatsApp Desk
                  </div>
                  <div className="text-[11px] font-mono text-emerald-300">
                    {COMPANY_INFO.whatsappDisplay} • Fast Reply
                  </div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp concierge"
                className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3.5">
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3 text-xs text-slate-300 leading-relaxed">
                Hello! Select a machine category or type your capacity requirement to get an instant
                factory quote from Coimbatore on WhatsApp.
              </div>

              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Quick Select Machine
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_TOPICS.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(active ? '' : topic)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-emerald-500 text-slate-950 font-bold'
                            : 'bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <input
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Capacity / City (e.g., 20L Grinder, Chennai)..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/45 border border-white/15 focus:border-emerald-400 focus:outline-none text-xs text-white placeholder:text-slate-500"
              />

              <div className="flex flex-col gap-2 pt-1">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-[0_0_24px_rgba(16,185,129,0.35)] transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Start WhatsApp Enquiry</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenQuote(selectedTopic || undefined);
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-medium cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Open Detailed Quote Builder</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Pill */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        aria-label="Enquire on WhatsApp"
        className="group flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-[#111621]/95 backdrop-blur-xl border border-emerald-500/45 shadow-[0_12px_36px_rgba(16,185,129,0.28)] hover:border-emerald-400 text-white cursor-pointer"
      >
        <span className="relative flex items-center justify-center w-9 h-9 rounded-full bg-emerald-500 text-slate-950 shadow-md">
          <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-35" />
          <WhatsAppIcon className="relative w-5 h-5" />
        </span>
        <div className="text-left hidden sm:block">
          <div className="text-xs font-bold leading-none text-white group-hover:text-emerald-300 transition-colors">
            WhatsApp Enquiry
          </div>
          <div className="text-[10px] font-mono text-emerald-400 mt-1 leading-none">
            {COMPANY_INFO.whatsappDisplay}
          </div>
        </div>
      </motion.button>
    </div>
  );
};
