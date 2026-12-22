import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Factory,
  Globe2,
  MapPin,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  ThumbsUp,
  Wrench,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { buildWhatsAppUrl, COMPANY_INFO, PRODUCT_VIDEOS, REVIEWS } from '../data/company';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import {
  AnimatedCounter,
  INDUSTRIAL_EASE,
  MagneticButton,
  ParallaxFrame,
  PrecisionReveal,
  SplitTextReveal,
} from '../components/motion/MotionPrimitives';
import { HeroCoverflowStage } from '../components/home/HeroCoverflowStage';
import { ProductCard } from '../components/products/ProductCard';

interface HomePageProps {
  onOpenQuote: (productName?: string) => void;
  onPlayVideo: (youtubeId: string, title: string) => void;
}

const FEATURED_TABS = [
  { slug: 'all', label: 'Top Machines' },
  { slug: 'commercial-wet-grinder', label: 'Wet Grinders' },
  { slug: 'roasting-machine', label: 'Roasters' },
  { slug: 'chicken-feather-machine', label: 'Poultry Machines' },
  { slug: 'chapati-making-plant', label: 'Chapati Plants' },
  { slug: 'new-items', label: 'New Arrivals' },
];

export const HomePage: React.FC<HomePageProps> = ({ onOpenQuote, onPlayVideo }) => {
  const [activeTab, setActiveTab] = useState('all');
  const [quickName, setQuickName] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickReq, setQuickReq] = useState('');
  const [quickSent, setQuickSent] = useState(false);

  const visibleProducts = useMemo(() => {
    if (activeTab === 'all') {
      const topIds = [
        'multipurpose-roasting-machine',
        'commercial-kitchen-wet-grinder',
        'rotary-drum-roaster',
        'hyderabad-chicken-feather-cleaning-machine',
        '10-kg-stainless-steel-potato-peeler-machine',
        'automatic-chapati-making-machine-new-items',
      ];
      return topIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean) as typeof PRODUCTS;
    }
    return PRODUCTS.filter((p) => p.categorySlug === activeTab).slice(0, 6);
  }, [activeTab]);

  const quickWaUrl = buildWhatsAppUrl({
    name: quickName.trim() || undefined,
    phone: quickPhone.trim() || undefined,
    message: quickReq.trim() || undefined,
  });

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(quickWaUrl, '_blank', 'noopener,noreferrer');
    setQuickSent(true);
  };

  return (
    <div className="overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-28 lg:pt-36 pb-20 lg:pb-24 bg-[#0B0D11] bg-engineering-grid overflow-hidden">
        {/* Radial Spotlight Glows */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-amber-500/12 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full bg-orange-600/10 blur-[140px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: INDUSTRIAL_EASE }}
                className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono text-slate-300">
                  COIMBATORE • EST. 2006 • TRUSTSEAL VERIFIED
                </span>
              </motion.div>

              <h1 className="font-display text-4xl sm:text-5xl xl:text-[56px] font-bold tracking-tight text-white leading-[1.08]">
                <SplitTextReveal
                  text="Industrial Food Processing Machinery Built to Endure"
                  highlightWords={['Machinery', 'Endure']}
                  delay={0.02}
                />
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.12, ease: INDUSTRIAL_EASE }}
                className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
              >
                Manufacturer & global exporter of heavy-duty{' '}
                <span className="text-white font-semibold">Commercial Wet Grinders</span>,{' '}
                <span className="text-white font-semibold">Rotary Drum Roasters</span>,{' '}
                <span className="text-white font-semibold">Chicken Feather Machines</span> &{' '}
                <span className="text-white font-semibold">Automatic Chapati Plants</span> under our
                flagship <span className="text-amber-400 font-semibold">Lakshmi</span> &{' '}
                <span className="text-amber-400 font-semibold">JPS</span> brands.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.18, ease: INDUSTRIAL_EASE }}
                className="flex flex-wrap items-center gap-3.5 pt-2"
              >
                <Link to="/products">
                  <MagneticButton className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 text-slate-950 font-bold text-sm shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:shadow-[0_0_40px_rgba(245,158,11,0.6)] transition-shadow cursor-pointer">
                    <span>Explore All 43 Machines</span>
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                </Link>

                <button
                  onClick={() => onOpenQuote()}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 font-semibold text-sm transition-all cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp Quote</span>
                </button>

                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 font-mono text-sm transition-all"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
              </motion.div>

              {/* Micro Key Highlights */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.65 }}
                className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-white/10"
              >
                {[
                  { label: 'Established', val: '2006' },
                  { label: 'Categories', val: '15 Ranges' },
                  { label: 'Export Reach', val: '7+ Nations' },
                  { label: 'Buyer Rating', val: '4.1 / 5 ★' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/[0.03] border border-white/5 rounded-xl p-3">
                    <div className="font-mono font-bold text-base text-amber-400">{stat.val}</div>
                    <div className="text-[11px] text-slate-400">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Interactive 3D Coverflow Stage */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.08, ease: INDUSTRIAL_EASE }}
              >
                <HeroCoverflowStage onOpenQuote={onOpenQuote} />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DUAL-TRACK INFINITE MARQUEE */}
      <section className="py-5 bg-[#12161F] border-y border-white/10 pause-on-hover overflow-hidden">
        <div className="flex w-max animate-marquee-left gap-6 items-center">
          {[...CATEGORIES, ...CATEGORIES].map((cat, idx) => (
            <Link
              key={`${cat.slug}-${idx}`}
              to={`/products?category=${cat.slug}`}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 hover:bg-amber-500/15 border border-white/10 hover:border-amber-400/40 text-xs font-medium text-slate-200 hover:text-amber-300 transition-colors whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>{cat.name}</span>
              <span className="font-mono text-[10px] text-slate-400">({cat.productCount})</span>
            </Link>
          ))}
        </div>
        <div className="mt-3 flex w-max animate-marquee-right gap-8 items-center text-[11px] font-mono uppercase tracking-widest text-slate-400">
          {[
            ...COMPANY_INFO.exportCountries,
            'SS 304 Food Grade',
            'Godrej & Crompton Motors',
            'Timken & SKF Bearings',
            ...COMPANY_INFO.exportCountries,
            'SS 304 Food Grade',
            'Godrej & Crompton Motors',
            'Timken & SKF Bearings',
          ].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-2 whitespace-nowrap">
              <Globe2 className="w-3.5 h-3.5 text-amber-500/80" />
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* 3. PRODUCT CATEGORIES & FEATURED MACHINERY (BRUSHED LIGHT BAND) */}
      <section className="py-20 lg:py-24 bg-[#F6F7F9] text-slate-900 bg-engineering-grid-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <PrecisionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-800 text-xs font-mono font-semibold mb-3">
                  <Wrench className="w-3.5 h-3.5" />
                  15 SPECIALIZED CATEGORIES
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                  Commercial & Industrial Machinery Lineup
                </h2>
                <p className="mt-2 text-slate-600 max-w-2xl text-sm sm:text-base">
                  Engineered for hotels, catering kitchens, poultry processing units, bakeries, and
                  food factories with natural black stone, SS 304/202 drums, and high-torque motors.
                </p>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors shrink-0"
              >
                <span>Browse All 43 Products</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </Link>
            </div>
          </PrecisionReveal>

          {/* Compact 15 Category Strip Grid */}
          <PrecisionReveal delay={0.1}>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-14">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/products?category=${cat.slug}`}
                  className="group relative flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-200/90 hover:border-amber-400 shadow-xs hover:shadow-md transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 p-1.5 shrink-0 overflow-hidden">
                    <img
                      src={cat.coverImage}
                      alt={cat.name}
                      loading="lazy"
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-2 leading-tight">
                      {cat.name}
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 mt-0.5">
                      {cat.productCount} {cat.productCount === 1 ? 'model' : 'models'}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </PrecisionReveal>

          {/* Interactive Tab Switcher for Featured Machines */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-2">
              {FEATURED_TABS.map((tab) => {
                const active = activeTab === tab.slug;
                return (
                  <button
                    key={tab.slug}
                    onClick={() => setActiveTab(tab.slug)}
                    className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      active ? 'text-slate-950' : 'text-slate-600 hover:text-slate-950 bg-white/80 border border-slate-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="home-featured-tab"
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 shadow-sm -z-0"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: INDUSTRIAL_EASE }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenQuote={onOpenQuote}
                  onPlayVideo={onPlayVideo}
                  variant="light"
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. HERITAGE, INFRASTRUCTURE & WHY JPS (OBSIDIAN BAND) */}
      <section className="py-20 lg:py-24 bg-[#0B0D11] relative overflow-hidden">
        <div className="absolute inset-0 bg-engineering-grid opacity-50 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Parallax Factory Visual */}
            <div className="lg:col-span-5">
              <PrecisionReveal>
                <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#12161F] p-3 shadow-2xl">
                  <ParallaxFrame className="rounded-2xl h-[360px] sm:h-[420px]" speed={26}>
                    <img
                      src={COMPANY_INFO.infrastructure.infraImage}
                      alt="J.P.S. Industries Manufacturing Facility Coimbatore"
                      className="w-full h-full object-cover scale-110"
                    />
                  </ParallaxFrame>
                  <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-[#0B0D11]/90 backdrop-blur-xl border border-white/15 p-4 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-[11px] font-mono text-amber-400 uppercase">
                        Coimbatore Facility
                      </div>
                      <div className="text-sm font-bold text-white">
                        In-House Fabrication, QC & Warehousing
                      </div>
                    </div>
                    <Link
                      to="/about"
                      className="px-3.5 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs font-bold shrink-0"
                    >
                      Profile →
                    </Link>
                  </div>
                </div>
              </PrecisionReveal>
            </div>

            {/* Right Story & Animated Telemetry */}
            <div className="lg:col-span-7 space-y-7">
              <PrecisionReveal>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono">
                  <Factory className="w-3.5 h-3.5" />
                  SINCE 2006 • COIMBATORE, INDIA
                </div>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                  Welcome to <span className="text-amber-400">J.P.S. Industries</span>
                </h2>
                <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                  {COMPANY_INFO.overview}
                </p>
                <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                  {COMPANY_INFO.mentorNote}
                </p>
              </PrecisionReveal>

              {/* Animated Counters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { val: 20, suffix: '+', label: 'Years Experience' },
                  { val: 43, suffix: '', label: 'Active Machines' },
                  { val: 100, suffix: '%', label: 'Response & Quality' },
                  { val: 7, suffix: '+', label: 'Export Countries' },
                ].map((item, i) => (
                  <PrecisionReveal key={item.label} delay={i * 0.08}>
                    <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                      <div className="font-display text-2xl sm:text-3xl font-bold text-amber-400">
                        <AnimatedCounter value={item.val} suffix={item.suffix} />
                      </div>
                      <div className="text-xs text-slate-400 mt-1">{item.label}</div>
                    </div>
                  </PrecisionReveal>
                ))}
              </div>

              {/* Statutory & Trust Badges */}
              <PrecisionReveal delay={0.2}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl bg-[#12161F] border border-white/10 p-3.5">
                    <div className="text-[11px] text-slate-400">GST Registration</div>
                    <div className="font-mono text-xs font-semibold text-white mt-0.5">
                      {COMPANY_INFO.gstNo}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#12161F] border border-white/10 p-3.5">
                    <div className="text-[11px] text-slate-400">Import Export Code</div>
                    <div className="font-mono text-xs font-semibold text-white mt-0.5">
                      {COMPANY_INFO.iecCode}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#12161F] border border-white/10 p-3.5">
                    <div className="text-[11px] text-slate-400">Manufacturing Brands</div>
                    <div className="font-mono text-xs font-semibold text-amber-400 mt-0.5">
                      Lakshmi & JPS
                    </div>
                  </div>
                </div>
              </PrecisionReveal>
            </div>
          </div>

          {/* Why Us 6-Card Grid */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {COMPANY_INFO.whyUs.map((item, idx) => (
              <PrecisionReveal key={item.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl bg-[#12161F]/90 border border-white/10 hover:border-amber-400/40 p-6 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              </PrecisionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRODUCT VIDEO DEMOS */}
      <section className="py-20 bg-[#10141C] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <PrecisionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
                  Machinery in Action
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                  Factory Working Demonstrations
                </h2>
              </div>
              <Link
                to="/gallery"
                className="text-sm font-semibold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1.5"
              >
                Open Full Photo & Video Gallery <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </PrecisionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCT_VIDEOS.slice(0, 6).map((vid, idx) => (
              <PrecisionReveal key={vid.id} delay={idx * 0.06}>
                <div
                  onClick={() => onPlayVideo(vid.youtubeId, vid.title)}
                  className="group rounded-2xl overflow-hidden bg-[#161B26] border border-white/10 hover:border-amber-400/50 cursor-pointer transition-all shadow-lg"
                >
                  <div className="relative aspect-video overflow-hidden bg-black">
                    <img
                      src={`https://img.youtube.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                      alt={vid.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative">
                        <span className="absolute inset-0 rounded-full bg-amber-400/40 animate-ping" />
                        <div className="relative w-14 h-14 rounded-full bg-amber-400 group-hover:bg-amber-300 text-slate-950 flex items-center justify-center shadow-xl transition-transform group-hover:scale-110">
                          <Play className="w-6 h-6 fill-current ml-0.5" />
                        </div>
                      </div>
                    </div>
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/75 text-amber-300 text-[10px] font-mono">
                      {vid.durationLabel}
                    </span>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-sm sm:text-base text-white truncate group-hover:text-amber-300 transition-colors">
                        {vid.title}
                      </h3>
                      <div className="text-xs text-slate-400 truncate">{vid.category}</div>
                    </div>
                    <Link
                      to={`/products/${vid.productId}`}
                      onClick={(e) => e.stopPropagation()}
                      className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-xs text-slate-200 shrink-0"
                    >
                      Specs
                    </Link>
                  </div>
                </div>
              </PrecisionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RATINGS & REVIEWS BENTO (BRUSHED LIGHT BAND) */}
      <section className="py-20 bg-[#F6F7F9] text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <PrecisionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 text-xs font-mono font-semibold mb-3">
                  <Award className="w-3.5 h-3.5" />
                  VERIFIED BUYER FEEDBACK
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950">
                  Trusted Across India & 7+ Export Countries
                </h2>
              </div>
              <Link
                to="/reviews"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-600 hover:text-amber-700"
              >
                View All Reviews <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </PrecisionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Score Summary Card */}
            <PrecisionReveal className="lg:col-span-4">
              <div className="h-full rounded-3xl bg-slate-950 text-white p-7 flex flex-col justify-between shadow-xl">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-5xl font-bold text-amber-400">
                      <AnimatedCounter value={COMPANY_INFO.ratings.overall} decimals={1} />
                    </span>
                    <span className="text-slate-400 text-lg">/ 5</span>
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-amber-400">
                    {[1, 2, 3, 4].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-current" />
                    ))}
                    <Star className="w-4 h-4 text-amber-400/50" />
                    <span className="ml-2 text-xs text-slate-300">
                      Reviewed by {COMPANY_INFO.ratings.totalUsers} Users
                    </span>
                  </div>

                  {/* Star Bars */}
                  <div className="mt-6 space-y-2.5">
                    {COMPANY_INFO.ratings.breakdown.map((row) => (
                      <div key={row.stars} className="flex items-center gap-3 text-xs">
                        <span className="w-8 font-mono text-slate-300">{row.stars} ★</span>
                        <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${row.percent}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, ease: INDUSTRIAL_EASE }}
                            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500"
                          />
                        </div>
                        <span className="w-9 text-right font-mono text-slate-400">
                          {row.percent}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* User Satisfaction */}
                <div className="mt-7 pt-6 border-t border-white/10">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    User Satisfaction
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    {COMPANY_INFO.ratings.satisfaction.map((sat) => (
                      <div
                        key={sat.label}
                        className="rounded-xl bg-white/5 border border-white/10 p-2.5"
                      >
                        <div className="font-mono font-bold text-lg text-emerald-400">
                          {sat.percent}%
                        </div>
                        <div className="text-[11px] text-slate-300">{sat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </PrecisionReveal>

            {/* Review Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {REVIEWS.slice(0, 4).map((rev, idx) => (
                <PrecisionReveal key={rev.id} delay={idx * 0.08}>
                  <div className="h-full rounded-2xl bg-white border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-700 font-display font-bold flex items-center justify-center">
                            {rev.initial}
                          </div>
                          <div>
                            <div className="font-bold text-sm text-slate-900">{rev.author}</div>
                            <div className="text-xs text-slate-500">{rev.location}</div>
                          </div>
                        </div>
                        <span className="text-[11px] font-mono text-slate-400">{rev.date}</span>
                      </div>

                      <div className="mt-3 inline-block px-2.5 py-1 rounded-md bg-slate-100 text-[11px] font-medium text-slate-700">
                        Product: {rev.product}
                      </div>

                      <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                        {rev.comment
                          ? `“${rev.comment}”`
                          : 'Verified buyer rated 5/5 for responsiveness and product quality.'}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                      {rev.badges.map((badge) => (
                        <span
                          key={badge}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full"
                        >
                          <ThumbsUp className="w-3 h-3" />
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </PrecisionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. QUICK ENQUIRY CTA BANNER */}
      <section className="py-20 bg-[#0B0D11] relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-amber-500/10 via-transparent to-orange-500/10" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-[#131823] border border-white/15 p-8 sm:p-10 lg:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 text-xs font-mono">
                <ShieldCheck className="w-3.5 h-3.5" />
                DIRECT COIMBATORE MANUFACTURER
              </div>
              <h2 className="font-display text-3xl font-bold text-white">
                Tell Us What You Are Looking For
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Need custom batch capacity, three-phase industrial motors, or export crating? Share
                your requirements and get factory-direct pricing from Mr. Santhosh & our team.
              </p>
              <div className="pt-2 space-y-2 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-300 hover:text-emerald-200 font-mono font-semibold"
                  >
                    WhatsApp: {COMPANY_INFO.whatsappDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span>{COMPANY_INFO.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-400" />
                  <a href={`tel:${COMPANY_INFO.phone}`} className="text-white font-mono">
                    {COMPANY_INFO.phone}
                  </a>
                  <span>({COMPANY_INFO.manager})</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              {quickSent ? (
                <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-6 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <div className="font-display font-bold text-lg text-white">
                    WhatsApp Enquiry Ready!
                  </div>
                  <p className="text-xs text-slate-300">
                    Thank you {quickName}. Continue in WhatsApp ({COMPANY_INFO.whatsappDisplay}) to send your requirement directly to our sales desk.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 pt-1">
                    <a
                      href={quickWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      Open WhatsApp
                    </a>
                    <button
                      onClick={() => {
                        setQuickSent(false);
                        setQuickReq('');
                      }}
                      className="px-4 py-2.5 rounded-xl bg-white/10 text-xs text-white cursor-pointer"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="space-y-3">
                  <textarea
                    required
                    rows={3}
                    value={quickReq}
                    onChange={(e) => setQuickReq(e.target.value)}
                    placeholder="Describe your machinery requirement (e.g., 20L Tilting Wet Grinder, 50 kg Roaster, Poultry Defeatherer)..."
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 focus:border-emerald-400 focus:outline-none text-sm text-white placeholder:text-slate-500 resize-none"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={quickName}
                      onChange={(e) => setQuickName(e.target.value)}
                      placeholder="Your Name"
                      className="px-4 py-3 rounded-xl bg-black/40 border border-white/15 focus:border-emerald-400 focus:outline-none text-sm text-white placeholder:text-slate-500"
                    />
                    <input
                      type="tel"
                      required
                      value={quickPhone}
                      onChange={(e) => setQuickPhone(e.target.value)}
                      placeholder="+91 Phone Number"
                      className="px-4 py-3 rounded-xl bg-black/40 border border-white/15 focus:border-emerald-400 focus:outline-none text-sm text-white font-mono placeholder:text-slate-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg transition-all cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Enquire Now on WhatsApp →</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
