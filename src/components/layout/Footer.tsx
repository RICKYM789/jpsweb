import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe2, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_INFO } from '../../data/company';
import { CATEGORIES } from '../../data/catalog';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

interface FooterProps {
  onOpenQuote: (productName?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuote }) => {
  return (
    <footer className="relative bg-[#07090D] border-t border-white/10 text-slate-300 overflow-hidden">
      <div className="absolute inset-0 bg-engineering-grid opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white p-1 shadow ring-1 ring-amber-400/30">
                <img
                  src={COMPANY_INFO.logoUrl}
                  alt="J.P.S. Industries"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div>
                <div className="font-display text-xl font-bold text-white">
                  J.P.S. <span className="text-amber-400">Industries</span>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  Manufacturer & Exporter • Est. 2006
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Coimbatore’s trusted manufacturer of commercial wet grinders, rotary drum roasters,
              poultry defeathering machines, potato peelers, and automated chapati plants.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                TrustSeal Verified
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-xs font-mono">
                GST: {COMPANY_INFO.gstNo}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-xs font-mono">
                IEC: {COMPANY_INFO.iecCode}
              </span>
            </div>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-4">
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Machinery Range
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {CATEGORIES.slice(0, 12).map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/products?category=${cat.slug}`}
                  className="text-xs text-slate-400 hover:text-amber-400 transition-colors truncate"
                >
                  › {cat.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact & Quick Links */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Factory & Contact
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href={COMPANY_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 text-slate-300 hover:text-amber-400 transition-colors"
              >
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed">
                  {COMPANY_INFO.address} <span className="text-amber-400">(Get Directions ↗)</span>
                </span>
              </a>
              <div className="flex items-center gap-2.5">
                <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-emerald-300 hover:text-emerald-200 transition-colors"
                >
                  {COMPANY_INFO.whatsappDisplay}
                </a>
                <span className="text-xs text-slate-400">• WhatsApp Enquiry</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="font-mono text-sm text-white hover:text-amber-400 transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
                <span className="text-xs text-slate-400">• {COMPANY_INFO.manager}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-400">
                <Globe2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Exporting to UK, USA, Kuwait, Saudi Arabia, Nepal, Thailand & Sri Lanka</span>
              </div>
            </div>
            <button
              onClick={() => onOpenQuote()}
              className="mt-2 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 text-xs font-semibold transition-all cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Enquire on WhatsApp
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.name}, Coimbatore. All Rights Reserved.
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/" className="hover:text-slate-300">
              Home
            </Link>
            <Link to="/about" className="hover:text-slate-300">
              About Us
            </Link>
            <Link to="/products" className="hover:text-slate-300">
              Our Products
            </Link>
            <Link to="/gallery" className="hover:text-slate-300">
              Photos & Videos
            </Link>
            <Link to="/reviews" className="hover:text-slate-300">
              Reviews
            </Link>
            <Link to="/contact" className="hover:text-slate-300">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
