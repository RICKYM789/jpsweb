import React from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  Factory,
  Globe2,
  Landmark,
  MapPin,
  Package,
  ShieldCheck,
  Truck,
  Users,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { AnimatedCounter, ParallaxFrame, PrecisionReveal } from '../components/motion/MotionPrimitives';

interface AboutPageProps {
  onOpenQuote: (productName?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenQuote }) => {
  const factRows = [
    { label: 'Nature of Business', value: COMPANY_INFO.natureOfBusiness, icon: Factory },
    { label: 'Additional Business', value: COMPANY_INFO.additionalBusiness.join(' • '), icon: Building2 },
    { label: 'Company CEO / GST Partner', value: COMPANY_INFO.ceo, icon: Users },
    { label: 'Mentor / Manager', value: COMPANY_INFO.manager, icon: Users },
    { label: 'Registered Address', value: COMPANY_INFO.registeredAddress, icon: MapPin },
    { label: 'Total Employees', value: COMPANY_INFO.employees, icon: Users },
    { label: 'Legal Status & Year', value: `${COMPANY_INFO.legalStatus} (Est. ${COMPANY_INFO.established})`, icon: ShieldCheck },
    { label: 'Annual Turnover', value: COMPANY_INFO.annualTurnover, icon: Landmark },
    { label: 'GST No. & Registration', value: `${COMPANY_INFO.gstNo} (${COMPANY_INFO.gstDate})`, icon: ShieldCheck },
    { label: 'Import Export Code (IEC)', value: COMPANY_INFO.iecCode, icon: Globe2 },
    { label: 'Banker', value: COMPANY_INFO.banker, icon: Landmark },
    { label: 'Manufacturing Brands', value: COMPANY_INFO.brands.join(', '), icon: Package },
    { label: 'Payment Modes', value: COMPANY_INFO.paymentModes.join(' • '), icon: CheckCircle2 },
    { label: 'Shipment Modes', value: COMPANY_INFO.shipmentModes.join(' • '), icon: Truck },
  ];

  return (
    <div className="pt-24 lg:pt-28 min-h-screen bg-[#F6F7F9] text-slate-900">
      {/* Hero */}
      <section className="bg-[#0B0D11] text-white py-16 border-b border-white/10 bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <PrecisionReveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono mb-4">
              ESTABLISHED 2006 • COIMBATORE, TAMIL NADU
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
              About <span className="text-amber-400">J.P.S. Industries</span>
            </h1>
            <p className="mt-4 text-slate-300 max-w-3xl text-base leading-relaxed">
              {COMPANY_INFO.overview}
            </p>
            <p className="mt-3 text-slate-400 max-w-3xl text-sm leading-relaxed">
              {COMPANY_INFO.mentorNote}
            </p>
          </PrecisionReveal>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { val: 2006, label: 'Year Commenced', suffix: '' },
              { val: 43, label: 'Machinery Models', suffix: '+' },
              { val: 20, label: 'Export Share %', suffix: '%' },
              { val: 100, label: 'Quality Score', suffix: '%' },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl bg-white/[0.04] border border-white/10 p-5">
                <div className="font-display text-3xl font-bold text-amber-400">
                  <AnimatedCounter value={s.val} suffix={s.suffix} />
                </div>
                <div className="text-xs text-slate-400 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure & Warehouse */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <PrecisionReveal>
            <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm h-full flex flex-col">
              <ParallaxFrame className="h-72 sm:h-80" speed={20}>
                <img
                  src={COMPANY_INFO.infrastructure.infraImage}
                  alt="JPS Industries Manufacturing Infrastructure"
                  className="w-full h-full object-cover scale-110"
                />
              </ParallaxFrame>
              <div className="p-7 flex-1">
                <div className="text-xs font-mono uppercase tracking-wider text-amber-600 font-semibold">
                  Manufacturing Unit
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-950">
                  Our Infrastructure
                </h2>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {COMPANY_INFO.infrastructure.description}
                </p>
              </div>
            </div>
          </PrecisionReveal>

          <PrecisionReveal delay={0.1}>
            <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm h-full flex flex-col">
              <ParallaxFrame className="h-72 sm:h-80" speed={20}>
                <img
                  src={COMPANY_INFO.infrastructure.warehouseImage}
                  alt="JPS Industries Warehouse"
                  className="w-full h-full object-cover scale-110"
                />
              </ParallaxFrame>
              <div className="p-7 flex-1">
                <div className="text-xs font-mono uppercase tracking-wider text-amber-600 font-semibold">
                  Storage & Dispatch
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-950">
                  Our Warehouse
                </h2>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {COMPANY_INFO.infrastructure.warehouseDescription}
                </p>
              </div>
            </div>
          </PrecisionReveal>
        </div>

        {/* Company Fact Sheet */}
        <PrecisionReveal className="mt-16">
          <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm">
            <div className="px-7 py-5 bg-slate-950 text-white flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold">Company Profile & Statutory Details</h2>
                <p className="text-xs text-slate-400">Verified Corporate & Export Credentials</p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                <ShieldCheck className="w-4 h-4" />
                IndiaMART TrustSeal Verified
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-slate-100">
              {factRows.map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.label} className="bg-white p-5 flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">{row.label}</div>
                      <div className="text-sm font-semibold text-slate-900 mt-0.5">{row.value}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </PrecisionReveal>

        {/* Export Markets */}
        <PrecisionReveal className="mt-12">
          <div className="rounded-3xl bg-[#0B0D11] text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-xl">
              <div className="text-xs font-mono uppercase tracking-wider text-amber-400">
                Major Global Markets ({COMPANY_INFO.exportPercentage} Export Volume)
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Exporting Across Asia, Middle East, UK & USA
              </h2>
              <p className="text-sm text-slate-400">
                Top export destination: <strong className="text-white">{COMPANY_INFO.topExportCountry}</strong> •
                Shipped via {COMPANY_INFO.shipmentModes.join(', ')}.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {COMPANY_INFO.exportCountries.map((country) => (
                <span
                  key={country}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/8 border border-white/15 text-xs font-semibold text-slate-100"
                >
                  <Globe2 className="w-3.5 h-3.5 text-amber-400" />
                  {country}
                </span>
              ))}
            </div>
          </div>
        </PrecisionReveal>

        <div className="mt-12 text-center flex flex-wrap justify-center gap-4">
          <Link
            to="/products"
            className="px-6 py-3.5 rounded-xl bg-slate-950 text-white font-semibold text-sm hover:bg-slate-800 transition-colors"
          >
            Explore Product Catalog
          </Link>
          <button
            onClick={() => onOpenQuote()}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-bold text-sm cursor-pointer"
          >
            Contact Sales Team
          </button>
        </div>
      </section>
    </div>
  );
};
