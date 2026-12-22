import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Phone,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { buildWhatsAppUrl, COMPANY_INFO } from '../data/company';
import { MachineImage } from '../components/ui/MachineImage';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { ProductCard } from '../components/products/ProductCard';
import { INDUSTRIAL_EASE, PrecisionReveal } from '../components/motion/MotionPrimitives';

interface ProductDetailPageProps {
  onOpenQuote: (productName?: string) => void;
  onPlayVideo: (youtubeId: string, title: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  onOpenQuote,
  onPlayVideo,
}) => {
  const { productId } = useParams<{ productId: string }>();
  const product = PRODUCTS.find((p) => p.id === productId);
  const [selectedImgIdx, setSelectedImgIdx] = useState(0);

  useEffect(() => {
    setSelectedImgIdx(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [productId]);

  if (!product) {
    return (
      <div className="pt-36 pb-24 min-h-screen bg-[#0B0D11] text-center px-4">
        <h1 className="font-display text-3xl font-bold text-white">Machine Not Found</h1>
        <p className="text-slate-400 mt-2">
          The requested machine specification page could not be located.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Machinery
        </Link>
      </div>
    );
  }

  const related = PRODUCTS.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  ).slice(0, 3);

  const paragraphs = product.description
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <div className="pt-24 lg:pt-28 min-h-screen bg-[#F6F7F9] text-slate-900">
      {/* Breadcrumb Bar */}
      <div className="bg-[#0B0D11] text-slate-400 py-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center gap-2 text-xs">
          <Link to="/" className="hover:text-amber-400">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/products" className="hover:text-amber-400">
            Our Products
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            to={`/products?category=${product.categorySlug}`}
            className="hover:text-amber-400"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-amber-400 font-medium">{product.name}</span>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Multi-Angle Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <motion.div
              key={product.images[selectedImgIdx]}
              initial={{ opacity: 0.5, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: INDUSTRIAL_EASE }}
              className="relative aspect-square rounded-3xl bg-white border border-slate-200 p-8 shadow-sm overflow-hidden flex items-center justify-center"
            >
              <MachineImage
                src={product.images[selectedImgIdx]}
                alt={product.name}
                className="w-full h-full object-contain"
              />
              {product.youtubeId && (
                <button
                  onClick={() => onPlayVideo(product.youtubeId!, product.name)}
                  className="absolute bottom-5 right-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-lg cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4" />
                  Watch Working Video
                </button>
              )}
            </motion.div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-5 sm:grid-cols-6 gap-2.5">
                {product.images.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    onClick={() => setSelectedImgIdx(idx)}
                    className={`aspect-square rounded-xl bg-white p-1.5 border-2 overflow-hidden transition-all cursor-pointer ${
                      idx === selectedImgIdx
                        ? 'border-amber-500 shadow-md scale-[1.03]'
                        : 'border-slate-200 hover:border-slate-400 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <MachineImage src={imgUrl} alt={`${product.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Technical Details & Quote Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <Link
                to={`/products?category=${product.categorySlug}`}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-800 text-xs font-mono font-semibold"
              >
                {product.categoryName}
              </Link>
              <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-slate-950 leading-tight">
                {product.name}
              </h1>

              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="font-mono text-3xl font-bold text-amber-600">
                  {product.priceDisplay}
                </span>
                <span className="text-sm text-slate-500">/ {product.unit} (Approx. Price)</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl({
                  product: product.name,
                  category: product.categoryName,
                  price: `${product.priceDisplay} / ${product.unit}`,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm whitespace-nowrap shadow-lg transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                WhatsApp Enquiry
              </a>
              <button
                onClick={() => onOpenQuote(product.name)}
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:brightness-105 text-slate-950 font-bold text-sm whitespace-nowrap shadow-md transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                Custom Quote
              </button>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-mono text-sm font-semibold whitespace-nowrap transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                {COMPANY_INFO.phone}
              </a>
            </div>

            {/* Trust Strip */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-white border border-slate-200 p-3 flex items-center gap-2.5 text-xs">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium text-slate-700">TrustSeal Verified</span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3 flex items-center gap-2.5 text-xs">
                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                <span className="font-medium text-slate-700">Made in Coimbatore</span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3 flex items-center gap-2.5 text-xs">
                <Truck className="w-4 h-4 text-slate-700 shrink-0" />
                <span className="font-medium text-slate-700">Road / Cargo / Sea</span>
              </div>
            </div>

            {/* Technical Specifications Table */}
            {product.specs.length > 0 && (
              <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
                <div className="px-5 py-3.5 bg-slate-950 text-white flex items-center justify-between">
                  <span className="font-display font-bold text-sm">Technical Specifications</span>
                  <span className="font-mono text-[11px] text-amber-400">
                    {product.specs.length} Parameters
                  </span>
                </div>
                <div className="divide-y divide-slate-100">
                  {product.specs.map((spec, idx) => (
                    <div
                      key={`${spec.label}-${idx}`}
                      className="grid grid-cols-12 px-5 py-2.5 text-xs sm:text-sm even:bg-slate-50/70"
                    >
                      <div className="col-span-5 font-medium text-slate-500 pr-2">
                        {spec.label}
                      </div>
                      <div className="col-span-7 font-mono font-semibold text-slate-900">
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            {paragraphs.length > 0 && (
              <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-2.5">
                <h2 className="font-display font-bold text-lg text-slate-950">
                  Product Overview & Applications
                </h2>
                <div className="space-y-2 text-sm text-slate-700 leading-relaxed">
                  {paragraphs.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Machinery */}
        {related.length > 0 && (
          <div className="mt-20 pt-12 border-t border-slate-200">
            <PrecisionReveal>
              <h2 className="font-display text-2xl font-bold text-slate-950 mb-6">
                More in {product.categoryName}
              </h2>
            </PrecisionReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onOpenQuote={onOpenQuote}
                  onPlayVideo={onPlayVideo}
                  variant="light"
                />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
