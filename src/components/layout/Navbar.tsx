import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_INFO } from '../../data/company';
import { CATEGORIES } from '../../data/catalog';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { MagneticButton, INDUSTRIAL_EASE } from '../motion/MotionPrimitives';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenQuote: (productName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch, onOpenQuote }) => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [location.pathname, location.search]);

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Our Products', to: '/products', hasMega: true },
    { label: 'About Us', to: '/about' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Reviews', to: '/reviews' },
    { label: 'Contact', to: '/contact' },
  ];

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Industrial Telemetry Strip */}
      <div
        className={`hidden lg:block border-b border-white/10 bg-[#07080B]/95 backdrop-blur-md transition-all duration-300 ${
          scrolled ? 'h-0 overflow-hidden opacity-0 border-none' : 'h-9 opacity-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-5">
            <a
              href={COMPANY_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{COMPANY_INFO.locationShort}</span>
            </a>
            <span className="text-slate-700">|</span>
            <span className="font-mono text-[11px] text-slate-300">
              GST: <span className="text-amber-400">{COMPANY_INFO.gstNo}</span>
            </span>
            <span className="text-slate-700">|</span>
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              TrustSeal Verified Manufacturer (Est. 2006)
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 transition-colors font-mono"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp: {COMPANY_INFO.whatsappDisplay}</span>
            </a>
            <span className="text-slate-700">|</span>
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="flex items-center gap-1.5 text-slate-200 hover:text-amber-400 transition-colors font-mono"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Floating Header */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0D11]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
            : 'bg-[#0B0D11]/75 backdrop-blur-lg border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="relative w-10 h-10 rounded-xl bg-white p-1 shadow-md ring-1 ring-amber-400/40 overflow-hidden group-hover:ring-amber-400 transition-all shrink-0">
              <img
                src={COMPANY_INFO.logoUrl}
                alt="J.P.S. Industries Logo"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <div className="whitespace-nowrap">
              <div className="font-display font-bold text-base sm:text-lg tracking-tight text-white flex items-center gap-1">
                J.P.S. <span className="text-amber-400">Industries</span>
              </div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400 hidden sm:block">
                Coimbatore • Food Machinery
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 relative shrink-0">
            {navLinks.map((link) => {
              const active = isActive(link.to);
              if (link.hasMega) {
                return (
                  <div
                    key={link.to}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <Link
                      to={link.to}
                      className={`relative px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1 whitespace-nowrap transition-colors ${
                        active ? 'text-amber-400' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          megaOpen ? 'rotate-180 text-amber-400' : ''
                        }`}
                      />
                      {active && (
                        <motion.span
                          layoutId="nav-active-pill"
                          className="absolute inset-0 rounded-lg bg-amber-500/10 border border-amber-500/25 -z-10"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        />
                      )}
                    </Link>

                    {/* Mega Menu */}
                    <AnimatePresence>
                      {megaOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 12, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.2, ease: INDUSTRIAL_EASE }}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[680px] z-50"
                        >
                          <div className="rounded-2xl bg-[#12161F]/98 backdrop-blur-2xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.65)] p-5">
                            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                              <div>
                                <div className="text-xs font-mono uppercase tracking-wider text-amber-400">
                                  15 Machinery Categories • 43 Models
                                </div>
                                <div className="text-sm text-slate-300">
                                  Commercial & Industrial Food Processing Equipment
                                </div>
                              </div>
                              <Link
                                to="/products"
                                className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                              >
                                View All <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                            <div className="grid grid-cols-3 gap-1.5">
                              {CATEGORIES.map((cat) => (
                                <Link
                                  key={cat.slug}
                                  to={`/products?category=${cat.slug}`}
                                  className="group/item flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 border border-transparent hover:border-amber-500/25 transition-all"
                                >
                                  <span className="text-xs font-medium text-slate-200 group-hover/item:text-amber-300 truncate pr-2">
                                    {cat.name}
                                  </span>
                                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-slate-400 group-hover/item:bg-amber-500/20 group-hover/item:text-amber-300">
                                    {cat.productCount}
                                  </span>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    active ? 'text-amber-400' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-lg bg-amber-500/10 border border-amber-500/25 -z-10"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions: Search + Get Quote */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenSearch}
              aria-label="Search products"
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/40 text-slate-300 hover:text-white text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer"
            >
              <Search className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="hidden xl:inline text-slate-400">Search machines...</span>
              <span className="hidden md:inline xl:hidden text-slate-400">Search</span>
              <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-black/40 border border-white/10 rounded text-slate-400">
                ⌘K
              </kbd>
            </button>

            <MagneticButton
              onClick={() => onOpenQuote()}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 text-slate-950 font-semibold text-sm whitespace-nowrap shadow-[0_0_24px_rgba(245,158,11,0.35)] hover:shadow-[0_0_32px_rgba(245,158,11,0.55)] transition-shadow cursor-pointer shrink-0"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Get Best Quote</span>
            </MagneticButton>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: INDUSTRIAL_EASE }}
            className="lg:hidden overflow-hidden bg-[#0E1118]/98 backdrop-blur-2xl border-b border-white/10"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium ${
                    isActive(link.to)
                      ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                      : 'text-slate-200 hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 flex flex-col gap-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-sm font-mono font-semibold"
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                  WhatsApp {COMPANY_INFO.whatsappDisplay}
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-100 text-sm font-mono"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  Call {COMPANY_INFO.phone}
                </a>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote();
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-semibold text-sm cursor-pointer"
                >
                  WhatsApp Quote Builder
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
