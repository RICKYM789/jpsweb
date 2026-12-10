import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Play, X, ZoomIn } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { COMPANY_INFO, PRODUCT_VIDEOS } from '../data/company';
import { MachineImage } from '../components/ui/MachineImage';
import { INDUSTRIAL_EASE, PrecisionReveal } from '../components/motion/MotionPrimitives';

interface GalleryPageProps {
  onPlayVideo: (youtubeId: string, title: string) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onPlayVideo }) => {
  const [selectedCat, setSelectedCat] = useState('all');
  const [lightbox, setLightbox] = useState<{ src: string; title: string; productId?: string } | null>(
    null
  );

  const galleryItems = useMemo(() => {
    const items: { src: string; title: string; category: string; catSlug: string; productId?: string }[] = [];
    for (const p of PRODUCTS) {
      for (const img of p.images.slice(0, 3)) {
        items.push({
          src: img,
          title: p.name,
          category: p.categoryName,
          catSlug: p.categorySlug,
          productId: p.id,
        });
      }
    }
    items.push(
      {
        src: COMPANY_INFO.infrastructure.infraImage,
        title: 'Our Manufacturing Infrastructure — Coimbatore',
        category: 'Facility',
        catSlug: 'facility',
      },
      {
        src: COMPANY_INFO.infrastructure.warehouseImage,
        title: 'Our Warehouse & Dispatch Unit',
        category: 'Facility',
        catSlug: 'facility',
      }
    );

    if (selectedCat === 'all') return items;
    return items.filter((item) => item.catSlug === selectedCat);
  }, [selectedCat]);

  return (
    <div className="pt-24 lg:pt-28 min-h-screen bg-[#0B0D11] text-white">
      {/* Header */}
      <section className="py-14 border-b border-white/10 bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <PrecisionReveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono mb-3">
              <Camera className="w-3.5 h-3.5" />
              MEDIA & FACTORY SHOWCASE
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold">
              Machine Photos & Working Videos
            </h1>
            <p className="mt-3 text-slate-300 max-w-2xl text-sm sm:text-base">
              Inspect multi-angle photography of our stainless-steel machines, Coimbatore facility,
              and live factory demonstration videos.
            </p>
          </PrecisionReveal>
        </div>
      </section>

      {/* Video Demos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 border-b border-white/10">
        <h2 className="font-display text-2xl font-bold mb-6">Live Working Videos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCT_VIDEOS.map((vid) => (
            <div
              key={vid.id}
              onClick={() => onPlayVideo(vid.youtubeId, vid.title)}
              className="group rounded-2xl overflow-hidden bg-[#12161F] border border-white/10 hover:border-amber-400/50 cursor-pointer transition-all"
            >
              <div className="relative aspect-video bg-black overflow-hidden">
                <img
                  src={`https://img.youtube.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                  alt={vid.title}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="font-display font-bold text-sm text-white group-hover:text-amber-300">
                  {vid.title}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">{vid.durationLabel}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Photo Filter & Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedCat('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
              selectedCat === 'all'
                ? 'bg-amber-400 text-slate-950'
                : 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10'
            }`}
          >
            All Photos
          </button>
          <button
            onClick={() => setSelectedCat('facility')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
              selectedCat === 'facility'
                ? 'bg-amber-400 text-slate-950'
                : 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10'
            }`}
          >
            Factory & Warehouse
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              onClick={() => setSelectedCat(c.slug)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                selectedCat === c.slug
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={`${item.src}-${idx}`}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() =>
                setLightbox({ src: item.src, title: item.title, productId: item.productId })
              }
              className="group relative rounded-2xl overflow-hidden bg-white border border-white/10 cursor-pointer"
            >
              <div className="aspect-square p-3 flex items-center justify-center">
                <MachineImage
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-bold text-white line-clamp-2">{item.title}</div>
                  <ZoomIn className="w-4 h-4 text-amber-400 shrink-0" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-lg flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={lightbox.title}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2, ease: INDUSTRIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-3xl bg-[#12161F] border border-white/15 overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-black/50 text-white hover:bg-black/80 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="bg-white p-6 aspect-square max-h-[65vh] flex items-center justify-center mx-auto">
                <img
                  src={lightbox.src}
                  alt={lightbox.title}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-4">
                <div className="font-display font-bold text-white">{lightbox.title}</div>
                {lightbox.productId && (
                  <Link
                    to={`/products/${lightbox.productId}`}
                    className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs font-bold shrink-0"
                  >
                    View Specs →
                  </Link>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
