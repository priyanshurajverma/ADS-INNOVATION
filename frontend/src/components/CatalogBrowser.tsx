"use client";

import React, { useState, useMemo } from "react";
import { 
  Search, 
  FileText, 
  Check, 
  Filter, 
  Layers, 
  MessageSquare,
  Sparkles
} from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";

interface CatalogBrowserProps {
  onOpenRFQWithProduct: (productName: string, categoryName: string) => void;
}

export const CatalogBrowser: React.FC<CatalogBrowserProps> = ({ onOpenRFQWithProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Filter products based on category and search query
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.specs.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="catalog" className="py-20 bg-brand-dark-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green-light text-xs font-semibold uppercase tracking-wider mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>Comprehensive Industrial Catalog</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Machinery, Spare Parts & Industrial Consumables
            </h2>
            <p className="text-slate-400 mt-2 text-base max-w-2xl">
              Explore our comprehensive range of 10 industrial divisions. Direct supply, fast delivery in Faridabad & NCR, and full warranty support.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search parts, tools, pumps, sensors..."
              className="w-full bg-brand-dark-950 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-green transition-colors"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-8">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === "all"
                ? "bg-brand-green text-white shadow-lg shadow-emerald-950/40"
                : "bg-brand-dark-950 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800"
            }`}
          >
            All Categories ({PRODUCTS.length})
          </button>

          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
                  isSelected
                    ? "bg-brand-green text-white shadow-lg shadow-emerald-950/40"
                    : "bg-brand-dark-950 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800"
                }`}
              >
                <span>{cat.name}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected ? "bg-emerald-800 text-white" : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {cat.itemCount}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Description Banner if category selected */}
        {selectedCategory !== "all" && (
          <div className="mb-8 p-5 rounded-2xl bg-gradient-to-r from-brand-dark-950 via-brand-dark-800 to-brand-dark-950 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs text-brand-gold font-mono uppercase tracking-wider block">
                Division Overview
              </span>
              <h3 className="text-lg font-bold text-white mt-0.5">
                {CATEGORIES.find((c) => c.id === selectedCategory)?.name}
              </h3>
              <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                {CATEGORIES.find((c) => c.id === selectedCategory)?.description}
              </p>
            </div>
            <button
              onClick={() => onOpenRFQWithProduct("General Division Requirement", selectedCategory)}
              className="flex-shrink-0 flex items-center gap-2 bg-brand-green/20 hover:bg-brand-green/30 text-brand-green-light px-4 py-2.5 rounded-lg text-xs font-semibold border border-brand-green/40 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Inquire for Division</span>
            </button>
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-brand-dark-950/60 rounded-2xl border border-slate-800">
            <Filter className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <h4 className="text-lg font-semibold text-white">No items match your search</h4>
            <p className="text-sm text-slate-400 mt-1">
              Try adjusting your query or click &ldquo;All Categories&rdquo; to browse all parts.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const categoryObj = CATEGORIES.find((c) => c.id === product.category);
              return (
                <div
                  key={product.id}
                  className="group bg-brand-dark-950/80 border border-slate-800 rounded-2xl overflow-hidden hover:border-brand-green/50 transition-all duration-300 hover:shadow-xl hover:shadow-brand-green/5 flex flex-col justify-between"
                >
                  {/* Card Header & Image */}
                  <div>
                    <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                      {/* Product Visual */}
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark-950 via-transparent to-transparent opacity-80" />

                      {/* Category Pill Tag */}
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 rounded-md bg-brand-dark-900/90 backdrop-blur-md text-brand-green-light text-[10px] font-semibold border border-brand-green/30">
                          {categoryObj?.name || product.category}
                        </span>
                      </div>

                      {/* Featured Badge */}
                      {product.featured && (
                        <div className="absolute top-3 right-3">
                          <span className="px-2 py-0.5 rounded-full bg-brand-gold/90 text-brand-dark-950 text-[10px] font-bold flex items-center gap-1 shadow">
                            <Sparkles className="w-3 h-3" />
                            <span>Featured</span>
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-5 space-y-3">
                      <div>
                        <h4 className="text-base font-bold text-white group-hover:text-brand-green-light transition-colors line-clamp-1">
                          {product.name}
                        </h4>
                        <p className="text-xs text-brand-gold font-medium mt-0.5 line-clamp-1">
                          {product.subtitle}
                        </p>
                      </div>

                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>

                      {/* Technical Specs List */}
                      <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                        {product.specs.slice(0, 3).map((spec, sIdx) => (
                          <div key={sIdx} className="flex items-start gap-1.5 text-[11px] text-slate-300">
                            <Check className="w-3.5 h-3.5 text-brand-green-light flex-shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{spec}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="p-5 pt-0">
                    <button
                      onClick={() => onOpenRFQWithProduct(product.name, categoryObj?.name || product.category)}
                      className="w-full flex items-center justify-center gap-2 bg-slate-800/90 hover:bg-brand-green text-slate-200 hover:text-white py-2.5 rounded-xl text-xs font-semibold transition-all border border-slate-700/80 hover:border-brand-green"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Request Quote / Part Specs</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Banner */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-brand-dark-950 via-slate-900 to-brand-dark-950 border border-slate-800 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white">
              Do not see the exact part number or machine configuration?
            </h3>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              We carry 2,500+ unlisted industrial references, special purpose toolings, and obsolete electronic card spares. Contact our technical desk in Ballabgarh.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://wa.me/919821039126?text=Hello%2C%20I%20need%20a%20special%20industrial%20part%2Fservice%20not%20listed%20in%20the%20catalog."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-xl text-xs font-semibold transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Ask via WhatsApp</span>
            </a>
            <button
              onClick={() => onOpenRFQWithProduct("Custom Industrial Inquiry", "Custom Requirement")}
              className="bg-brand-green hover:bg-brand-green-dark text-white px-5 py-3 rounded-xl text-xs font-semibold transition-colors"
            >
              Send Part Drawing
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CatalogBrowser;
