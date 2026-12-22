import React, { useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_INFO } from '../data/company';
import { CATEGORIES } from '../data/catalog';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { PrecisionReveal } from '../components/motion/MotionPrimitives';

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    category: CATEGORIES[0].name,
    capacity: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = buildWhatsAppUrl({
    category: form.category,
    capacity: form.capacity.trim() || undefined,
    name: form.name.trim() || undefined,
    phone: form.phone.trim() || undefined,
    message: form.message.trim() || undefined,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <div className="pt-24 lg:pt-28 min-h-screen bg-[#F6F7F9] text-slate-900">
      <section className="bg-[#0B0D11] text-white py-14 border-b border-white/10 bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <PrecisionReveal>
            <div className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
              Direct Factory Contact • Coimbatore
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold">
              Contact J.P.S. Industries
            </h1>
            <p className="mt-3 text-slate-300 max-w-2xl text-sm sm:text-base">
              Speak directly with our Coimbatore manufacturing team for machine quotations, custom
              capacities, and domestic or export shipping.
            </p>
          </PrecisionReveal>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 space-y-5">
            <PrecisionReveal>
              <div className="rounded-3xl bg-white border border-slate-200 p-7 shadow-xs space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center shrink-0">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Contact Person</div>
                    <div className="font-display font-bold text-lg text-slate-950">
                      {COMPANY_INFO.manager}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">WhatsApp Enquiry (Instant Quote)</div>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono font-bold text-xl text-emerald-700 hover:text-emerald-600 transition-colors"
                    >
                      {COMPANY_INFO.whatsappDisplay}
                    </a>
                    <div className="text-xs text-emerald-600 font-medium mt-0.5">
                      Tap to chat directly on WhatsApp
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Phone / Call Us</div>
                    <a
                      href={`tel:${COMPANY_INFO.phone}`}
                      className="font-mono font-bold text-xl text-slate-950 hover:text-amber-600 transition-colors"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                    <div className="text-xs text-emerald-600 font-medium mt-0.5">
                      {COMPANY_INFO.responseRate} • 100% Buyer Response Score
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Factory Address</div>
                    <div className="text-sm font-semibold text-slate-900 mt-0.5 leading-relaxed">
                      {COMPANY_INFO.address}
                    </div>
                    <a
                      href={COMPANY_INFO.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-amber-600 hover:text-amber-700"
                    >
                      Get Directions on Google Maps <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Corporate / Registered Office</div>
                    <div className="text-sm font-medium text-slate-800 mt-0.5">
                      {COMPANY_INFO.registeredAddress}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      Proprietrix: {COMPANY_INFO.ceo} • GST: {COMPANY_INFO.gstNo}
                    </div>
                  </div>
                </div>
              </div>
            </PrecisionReveal>

            <PrecisionReveal delay={0.1}>
              <div className="rounded-3xl bg-[#0B0D11] text-white p-6 space-y-3">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-mono">
                  <Clock className="w-4 h-4" />
                  QUICK QUOTE TIPS
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  To receive the fastest accurate quotation, please share your target machine type,
                  desired batch capacity (e.g. 10L / 20L / 100kg), power phase (Single / Three
                  Phase), and delivery destination.
                </p>
              </div>
            </PrecisionReveal>
          </div>

          {/* Interactive Quote Form */}
          <div className="lg:col-span-7">
            <PrecisionReveal delay={0.1}>
              <div className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-9 shadow-sm">
                {submitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-600">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <h2 className="font-display text-2xl font-bold text-slate-950">
                      WhatsApp Enquiry Ready!
                    </h2>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Thank you, <strong>{form.name}</strong>. Your enquiry for{' '}
                      <strong>{form.category}</strong> is ready to send on WhatsApp{' '}
                      <span className="font-mono font-semibold text-emerald-700">
                        ({COMPANY_INFO.whatsappDisplay})
                      </span>
                      .
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        Open WhatsApp Chat
                      </a>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="px-5 py-3 rounded-xl bg-slate-950 text-white text-xs font-semibold cursor-pointer"
                      >
                        Edit Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div>
                        <h2 className="font-display text-2xl font-bold text-slate-950">
                          Request Best Factory Quote
                        </h2>
                        <p className="text-xs text-slate-500 mt-1">
                          Direct from J.P.S. Industries, Coimbatore
                        </p>
                      </div>
                      <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                        <ShieldCheck className="w-4 h-4" />
                        Verified Manufacturer
                      </span>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="Enter full name"
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-amber-500 focus:outline-none text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Mobile / Phone (+91) *
                          </label>
                          <input
                            type="tel"
                            required
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            placeholder="+91 98XXX XXXXX"
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-amber-500 focus:outline-none text-sm font-mono"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Machine Category
                          </label>
                          <select
                            value={form.category}
                            onChange={(e) => setForm({ ...form, category: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-amber-500 focus:outline-none text-sm"
                          >
                            {CATEGORIES.map((c) => (
                              <option key={c.slug} value={c.name}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Required Capacity / Quantity
                          </label>
                          <input
                            type="text"
                            value={form.capacity}
                            onChange={(e) => setForm({ ...form, capacity: e.target.value })}
                            placeholder="e.g., 20 Litre, 1 Piece"
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-amber-500 focus:outline-none text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Requirement Details *
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder="Tell us about your usage/application, power phase (Single or Three Phase), and delivery location..."
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-amber-500 focus:outline-none text-sm resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg transition-all cursor-pointer"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        Send Enquiry on WhatsApp ({COMPANY_INFO.whatsappDisplay})
                      </button>
                    </form>
                  </>
                )}
              </div>
            </PrecisionReveal>
          </div>
        </div>
      </section>
    </div>
  );
};
