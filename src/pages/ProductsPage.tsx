import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/products/ProductCard';
import { INDUSTRIAL_EASE } from '../components/motion/MotionPrimitives';

interface ProductsPageProps {
  onOpenQuote: (productName?: string) => void;
  onPlayVideo: (youtubeId: string, title: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ onOpenQuote, onPlayVideo }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [searchQuery, setSearchQuery] = useState('');
  const [phaseFilter, setPhaseFilter] = useState<'all' | 'single' | 'three' | 'gas'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  React.useEffect(() => {
    const paramCat = searchParams.get('category') || 'all';
    setSelectedCategory(paramCat);
  }, [searchParams]);

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    if (slug === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: slug });
    }
  };

  const activeCategoryObj = CATEGORIES.find((c) => c.slug === selectedCategory);

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.categorySlug === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.specs.some((s) => s.value.toLowerCase().includes(q) || s.label.toLowerCase().includes(q))
      );
    }

    if (phaseFilter !== 'all') {
      list = list.filter((p) => {
        const joined = p.specs.map((s) => `${s.label} ${s.value}`).join(' ').toLowerCase();
        if (phaseFilter === 'single') return joined.includes('single');
        if (phaseFilter === 'three') return joined.includes('three');
        if (phaseFilter === 'gas') return joined.includes('gas') || joined.includes('lpg');
        return true;
      });
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.priceNumeric - b.priceNumeric);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.priceNumeric - a.priceNumeric);
    }

    return list;
  }, [selectedCategory, searchQuery, phaseFilter, sortBy]);

  return (
    <div className="pt-24 lg:pt-28 min-h-screen bg-[#F6F7F9] text-slate-900">
      {/* Dark Catalog Header */}
      <section className="bg-[#0B0D11] text-white py-14 border-b border-white/10 bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
              J.P.S. Industries • Product Catalog
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              {activeCategoryObj ? activeCategoryObj.name : 'All Commercial & Industrial Machinery'}
            </h1>
            <p className="mt-3 text-slate-300 max-w-3xl text-sm sm:text-base">
              {activeCategoryObj
                ? activeCategoryObj.description
                : 'Explore all 43 heavy-duty stainless steel food processing machines across 15 categories, manufactured in Coimbatore with 1-year warranty and pan-India & global dispatch.'}
            </p>
          </div>

          {/* Search & Controls */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-6 relative">
              <Search className="w-4 h-4 text-amber-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by machine name, capacity (20L, 100 kg), motor HP, or application..."
                className="w-full pl-11 pr-10 py-3.5 rounded-xl bg-white/8 border border-white/15 focus:border-amber-400 focus:outline-none text-sm text-white placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="lg:col-span-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-xl p-1">
                {[
                  { id: 'all', label: 'All Power' },
                  { id: 'single', label: 'Single Phase' },
                  { id: 'three', label: 'Three Phase' },
                  { id: 'gas', label: 'Gas / LPG' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setPhaseFilter(opt.id as any)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      phaseFilter === opt.id
                        ? 'bg-amber-400 text-slate-950 font-bold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <SlidersHorizontal className="w-4 h-4 text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3 py-2 rounded-xl bg-white/8 border border-white/15 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="featured" className="bg-slate-900">
                    Sort: Featured
                  </option>
                  <option value="price-asc" className="bg-slate-900">
                    Price: Low to High
                  </option>
                  <option value="price-desc" className="bg-slate-900">
                    Price: High to Low
                  </option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Scrollable Category Pill Bar */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleCategoryChange('all')}
            className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-slate-950 text-amber-400 shadow'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-amber-400'
            }`}
          >
            All Categories ({PRODUCTS.length})
          </button>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                onClick={() => handleCategoryChange(cat.slug)}
                className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-slate-950 text-amber-400 shadow'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-amber-400'
                }`}
              >
                {cat.name} ({cat.productCount})
              </button>
            );
          })}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6 text-xs font-mono text-slate-500">
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-amber-600" />
            <span>
              Showing <strong className="text-slate-900">{filteredProducts.length}</strong> machines
            </span>
          </div>
          {(selectedCategory !== 'all' || searchQuery || phaseFilter !== 'all') && (
            <button
              onClick={() => {
                handleCategoryChange('all');
                setSearchQuery('');
                setPhaseFilter('all');
              }}
              className="text-amber-600 hover:underline font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center space-y-3">
            <div className="font-display text-xl font-bold text-slate-900">
              No matching machines found
            </div>
            <p className="text-sm text-slate-500">
              Try clearing your search or power filter, or ask us for custom capacity fabrication.
            </p>
            <button
              onClick={() => onOpenQuote(searchQuery || 'Custom Machine Enquiry')}
              className="mt-2 px-5 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-semibold text-sm cursor-pointer"
            >
              Request Custom Build Quote
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: INDUSTRIAL_EASE }}
                >
                  <ProductCard
                    product={product}
                    onOpenQuote={onOpenQuote}
                    onPlayVideo={onPlayVideo}
                    variant="light"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
    </div>
  );
};
