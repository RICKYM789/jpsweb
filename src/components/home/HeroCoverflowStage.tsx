import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import { PRODUCTS, Product } from '../../data/catalog';
import { MachineImage } from '../ui/MachineImage';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

interface HeroCoverflowStageProps {
  onOpenQuote: (productName: string) => void;
}

const FEATURED_IDS = [
  'multipurpose-roasting-machine',
  'commercial-tilting-wet-grinder-wet-grinder',
  'chicken-cutting-machine',
  'batter-mixer-machine',
  'rotary-drum-roaster',
  'automatic-chapati-making-machine-new-items',
  'commercial-kitchen-wet-grinder',
];

export const HeroCoverflowStage: React.FC<HeroCoverflowStageProps> = ({ onOpenQuote }) => {
  const featured: Product[] = FEATURED_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
    Boolean
  ) as Product[];

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featured.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, featured.length]);

  const activeProduct = featured[activeIndex];

  const prev = () => setActiveIndex((i) => (i - 1 + featured.length) % featured.length);
  const next = () => setActiveIndex((i) => (i + 1) % featured.length);

  const getRelativeOffset = (index: number) => {
    const total = featured.length;
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div
      className="relative select-none overflow-hidden px-2 py-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Ambient Radial Forge Glow behind active machine */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[320px] sm:w-[440px] h-[320px] sm:h-[440px] rounded-full bg-amber-500/15 blur-[100px]" />
      </div>

      {/* 3D Perspective Stage */}
      <div className="relative h-[390px] sm:h-[420px] flex items-center justify-center perspective-[1200px]">
        {featured.map((item, idx) => {
          const offset = getRelativeOffset(idx);
          const isCenter = offset === 0;
          const abs = Math.abs(offset);
          if (abs > 1) return null;

          return (
            <motion.div
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              initial={false}
              animate={{
                x: offset * 135,
                scale: isCenter ? 1 : 0.78,
                rotateY: offset * -20,
                zIndex: isCenter ? 30 : 15,
                opacity: isCenter ? 1 : 0.65,
              }}
              transition={{
                type: 'spring',
                stiffness: 240,
                damping: 26,
              }}
              className={`absolute w-[275px] sm:w-[320px] rounded-3xl overflow-hidden border transition-colors ${
                isCenter
                  ? 'border-amber-400/50 bg-[#151A24] shadow-[0_28px_70px_rgba(0,0,0,0.75)] cursor-default'
                  : 'border-white/15 bg-[#11151E]/90 cursor-pointer hover:border-amber-400/35'
              }`}
            >
              {/* Top Spec HUD */}
              <div className="px-4 py-3 flex items-center justify-between border-b border-white/10 bg-black/30">
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 truncate max-w-[160px]">
                  {item.categoryName}
                </span>
                <span className="text-[11px] font-mono font-semibold text-white bg-white/10 px-2 py-0.5 rounded-md">
                  {item.priceDisplay}
                </span>
              </div>

              {/* Studio Image Pedestal */}
              <div className="relative h-52 sm:h-56 bg-gradient-to-b from-white to-slate-100 p-4 overflow-hidden flex items-center justify-center">
                <MachineImage
                  src={item.images[0]}
                  alt={item.name}
                  className="w-full h-full object-contain drop-shadow-md"
                />
                {isCenter && (
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/90 text-amber-300 text-[10px] font-mono shadow">
                      <Zap className="w-3 h-3" />
                      {item.specs[1]?.value || 'Heavy Duty'}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-semibold shadow">
                      Made in India
                    </span>
                  </div>
                )}
              </div>

              {/* Card Footer */}
              <div className="relative z-10 bg-[#151A24] p-4">
                <h3 className="font-display font-bold text-sm sm:text-base text-white truncate">
                  {item.name}
                </h3>
                {isCenter && (
                  <div className="mt-3 flex items-center gap-2">
                    <Link
                      to={`/products/${item.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors"
                    >
                      View Specs <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenQuote(item.name);
                      }}
                      className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      WhatsApp
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Stage Controls & Active Title Readout */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          onClick={prev}
          aria-label="Previous featured machine"
          className="p-2.5 rounded-full bg-white/5 hover:bg-amber-400 hover:text-slate-950 border border-white/15 text-slate-200 transition-all cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1.5">
          {featured.map((f, idx) => (
            <button
              key={f.id}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show ${f.name}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex ? 'w-7 bg-amber-400' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          aria-label="Next featured machine"
          className="p-2.5 rounded-full bg-white/5 hover:bg-amber-400 hover:text-slate-950 border border-white/15 text-slate-200 transition-all cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeProduct.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-2 text-center text-xs font-mono text-slate-400"
        >
          <span className="text-amber-400">{String(activeIndex + 1).padStart(2, '0')}</span> /{' '}
          {String(featured.length).padStart(2, '0')} — {activeProduct.name}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
