import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../../data/catalog';
import { MachineImage } from '../ui/MachineImage';
import { INDUSTRIAL_EASE } from '../motion/MotionPrimitives';

interface SearchCommandModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchCommandModal: React.FC<SearchCommandModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.specs.some((s) => s.value.toLowerCase().includes(q))
    ).slice(0, 10);
  }, [query]);

  const matchedCats = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATEGORIES.slice(0, 5);
    return CATEGORIES.filter((c) => c.name.toLowerCase().includes(q)).slice(0, 5);
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
          className="fixed inset-0 z-[85] bg-black/75 backdrop-blur-md flex items-start justify-center pt-[10vh] px-4 overscroll-contain"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search Machinery Catalog"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: INDUSTRIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-[#11151E] border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-5 h-5 text-amber-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 43 machines by name, capacity (20L, 100 kg), motor HP, or application..."
                className="w-full bg-transparent text-white placeholder:text-slate-500 text-sm focus:outline-none"
              />
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg bg-white/5 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div data-lenis-prevent className="max-h-[60vh] overflow-y-auto overscroll-contain p-4 space-y-5">
              {matchedCats.length > 0 && (
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2 px-1">
                    Categories
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {matchedCats.map((cat) => (
                      <button
                        key={cat.slug}
                        onClick={() => {
                          navigate(`/products?category=${cat.slug}`);
                          onClose();
                        }}
                        className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-amber-500/15 border border-white/10 hover:border-amber-500/30 text-xs text-slate-200 hover:text-amber-300 transition-colors cursor-pointer"
                      >
                        {cat.name} ({cat.productCount})
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2 px-1">
                  {query ? `Matching Machinery (${results.length})` : 'Popular Machinery'}
                </div>
                {results.length === 0 ? (
                  <div className="py-8 text-center text-sm text-slate-400">
                    No matching machines found for "{query}".
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {results.map((prod) => (
                      <button
                        key={prod.id}
                        onClick={() => {
                          navigate(`/products/${prod.id}`);
                          onClose();
                        }}
                        className="w-full flex items-center gap-3.5 p-2.5 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all text-left group cursor-pointer"
                      >
                        <div className="w-12 h-12 rounded-lg bg-white p-1 shrink-0 overflow-hidden">
                          <MachineImage src={prod.images[0]} alt={prod.name} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-semibold text-white group-hover:text-amber-300 truncate">
                            {prod.name}
                          </div>
                          <div className="text-xs text-slate-400 flex items-center gap-2">
                            <span>{prod.categoryName}</span>
                            <span>•</span>
                            <span className="font-mono text-amber-400">
                              {prod.priceDisplay} / {prod.unit}
                            </span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all shrink-0" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
