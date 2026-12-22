import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import { Product } from '../../data/catalog';
import { buildWhatsAppUrl } from '../../data/company';
import { TiltCard } from '../motion/MotionPrimitives';
import { MachineImage } from '../ui/MachineImage';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

interface ProductCardProps {
  product: Product;
  onOpenQuote: (productName: string) => void;
  onPlayVideo?: (youtubeId: string, title: string) => void;
  variant?: 'dark' | 'light';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenQuote,
  onPlayVideo,
  variant = 'light',
}) => {
  const isLight = variant === 'light';

  const keySpecs = product.specs
    .filter((s) =>
      ['capacity', 'motor power', 'motor', 'power', 'phase', 'production capacity', 'bird capacity'].some((k) =>
        s.label.toLowerCase().includes(k)
      )
    )
    .slice(0, 3);

  return (
    <TiltCard
      className={`rounded-2xl overflow-hidden flex flex-col border transition-all duration-300 ${
        isLight
          ? 'bg-white border-slate-200/90 shadow-[0_8px_30px_rgba(15,23,42,0.06)] hover:border-amber-400/70 hover:shadow-[0_18px_40px_rgba(245,158,11,0.12)]'
          : 'bg-[#121620] border-white/10 hover:border-amber-400/50 shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
      }`}
    >
      {/* Image Stage */}
      <Link
        to={`/products/${product.id}`}
        className={`relative block h-56 p-5 overflow-hidden ${
          isLight ? 'bg-gradient-to-b from-slate-50 to-white' : 'bg-white'
        }`}
      >
        <MachineImage
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-full bg-slate-900/85 backdrop-blur-sm text-amber-300 text-[10px] font-mono uppercase tracking-wide truncate max-w-[170px]">
            {product.categoryName}
          </span>
          {product.images.length > 1 && (
            <span className="px-2 py-0.5 rounded-full bg-slate-900/75 text-white text-[10px] font-mono">
              {product.images.length} photos
            </span>
          )}
        </div>

        {product.youtubeId && onPlayVideo && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onPlayVideo(product.youtubeId!, product.name);
            }}
            aria-label={`Watch ${product.name} video`}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-600 hover:bg-red-500 text-white text-[10px] font-semibold shadow-md transition-colors cursor-pointer z-20"
          >
            <PlayCircle className="w-3.5 h-3.5" />
            Demo Video
          </button>
        )}
      </Link>

      {/* Content */}
      <div
        className={`flex-1 p-5 flex flex-col justify-between border-t ${
          isLight ? 'border-slate-100' : 'border-white/10'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <Link to={`/products/${product.id}`} className="group/title">
              <h3
                className={`font-display font-bold text-base leading-snug group-hover/title:text-amber-500 transition-colors line-clamp-2 ${
                  isLight ? 'text-slate-900' : 'text-white'
                }`}
              >
                {product.name}
              </h3>
            </Link>
          </div>

          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono font-bold text-lg text-amber-600 dark:text-amber-400">
              {product.priceDisplay}
            </span>
            <span className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              / {product.unit}
            </span>
          </div>

          {/* Spec Pills */}
          {keySpecs.length > 0 && (
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {keySpecs.map((spec) => (
                <span
                  key={`${spec.label}-${spec.value}`}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-mono ${
                    isLight
                      ? 'bg-slate-100 text-slate-700 border border-slate-200/80'
                      : 'bg-white/5 text-slate-300 border border-white/10'
                  }`}
                >
                  <span className="opacity-60">{spec.label}:</span>
                  <span className="font-semibold">{spec.value}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Action Row */}
        <div className="mt-5 pt-4 border-t border-slate-100/80 dark:border-white/10 flex items-center gap-2">
          <Link
            to={`/products/${product.id}`}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
              isLight
                ? 'bg-slate-900 hover:bg-slate-800 text-white'
                : 'bg-white/10 hover:bg-white/15 text-white'
            }`}
          >
            <span>Specifications</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => onOpenQuote(product.name)}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold shadow-sm transition-all cursor-pointer"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </button>
          <a
            href={buildWhatsAppUrl({
              product: product.name,
              category: product.categoryName,
              price: `${product.priceDisplay} / ${product.unit}`,
            })}
            target="_blank"
            rel="noopener noreferrer"
            title="Chat directly on WhatsApp"
            aria-label={`Direct WhatsApp chat for ${product.name}`}
            className={`p-2.5 rounded-xl border transition-colors ${
              isLight
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
            }`}
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </TiltCard>
  );
};
