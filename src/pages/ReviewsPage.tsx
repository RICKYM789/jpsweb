import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Star, ThumbsUp } from 'lucide-react';
import { COMPANY_INFO, REVIEWS } from '../data/company';
import { AnimatedCounter, INDUSTRIAL_EASE, PrecisionReveal } from '../components/motion/MotionPrimitives';

export const ReviewsPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'comments'>('all');

  const list = filter === 'comments' ? REVIEWS.filter((r) => Boolean(r.comment)) : REVIEWS;

  return (
    <div className="pt-24 lg:pt-28 min-h-screen bg-[#F6F7F9] text-slate-900">
      <section className="bg-[#0B0D11] text-white py-16 border-b border-white/10 bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <PrecisionReveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-3">
              <Award className="w-3.5 h-3.5" />
              CUSTOMER RATINGS & TESTIMONIALS
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold">
              Rated 4.1 / 5 by Verified Machinery Buyers
            </h1>
            <p className="mt-3 text-slate-300 max-w-2xl text-sm sm:text-base">
              Feedback from commercial kitchens, food manufacturers, and poultry units across
              India and overseas export buyers.
            </p>
          </PrecisionReveal>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-3xl bg-[#12161F] border border-white/10 p-7">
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
                <Star className="w-4 h-4 text-amber-400/40" />
                <span className="ml-2 text-xs text-slate-300">
                  Reviewed by {COMPANY_INFO.ratings.totalUsers} Users
                </span>
              </div>
              <div className="mt-6 space-y-2.5">
                {COMPANY_INFO.ratings.breakdown.map((row) => (
                  <div key={row.stars} className="flex items-center gap-3 text-xs">
                    <span className="w-8 font-mono text-slate-300">{row.stars} ★</span>
                    <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${row.percent}%` }}
                        transition={{ duration: 0.9, ease: INDUSTRIAL_EASE }}
                        className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500"
                      />
                    </div>
                    <span className="w-9 text-right font-mono text-slate-400">{row.percent}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
              {COMPANY_INFO.ratings.satisfaction.map((sat) => (
                <div
                  key={sat.label}
                  className="rounded-3xl bg-[#12161F] border border-white/10 p-6 flex flex-col justify-center items-center text-center"
                >
                  <div className="font-display text-4xl font-bold text-emerald-400">
                    <AnimatedCounter value={sat.percent} suffix="%" />
                  </div>
                  <div className="mt-2 text-sm font-semibold text-white">{sat.label}</div>
                  <div className="text-xs text-slate-400 mt-1">Verified Buyer Metric</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center gap-2 mb-8">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
              filter === 'all'
                ? 'bg-slate-950 text-amber-400'
                : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            All Featured Reviews ({REVIEWS.length})
          </button>
          <button
            onClick={() => setFilter('comments')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
              filter === 'comments'
                ? 'bg-slate-950 text-amber-400'
                : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            With Written Comments
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((rev, idx) => (
            <PrecisionReveal key={rev.id} delay={idx * 0.05}>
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

                  <div className="mt-3 flex items-center gap-1 text-amber-500">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>

                  <div className="mt-2 inline-block px-2.5 py-1 rounded-md bg-slate-100 text-[11px] font-medium text-slate-700">
                    Product: {rev.product}
                  </div>

                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                    {rev.comment
                      ? `“${rev.comment}”`
                      : 'Buyer rated 5 stars for responsiveness and product quality.'}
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
      </section>
    </div>
  );
};
