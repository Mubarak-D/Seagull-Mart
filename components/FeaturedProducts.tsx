"use client";

import React, { useState, useMemo } from "react";

interface Product {
  id: number;
  name: string;
  brand: string;
  origin: string;
  category: string;
  icon: string;
  description: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Excellence 70% Dark",
    brand: "Lindt",
    origin: "Switzerland",
    category: "Chocolates",
    icon: "🍫",
    description: "Rich, velvety dark chocolate with perfect cocoa balance.",
  },
  {
    id: 2,
    name: "Ferrero Rocher T24",
    brand: "Ferrero",
    origin: "Italy",
    category: "Chocolates",
    icon: "✨",
    description: "Whole hazelnut in milk chocolate and nut croquante.",
  },
  {
    id: 3,
    name: "Espresso 57 Intense",
    brand: "Davidoff",
    origin: "Germany",
    category: "Coffee",
    icon: "☕",
    description: "Deep, dark roasted coffee with a smooth finish.",
  },
  {
    id: 4,
    name: "Qualità Oro Ground",
    brand: "Lavazza",
    origin: "Italy",
    category: "Coffee",
    icon: "🇮🇹",
    description: "A unique combination of 6 varieties of Arabica beans.",
  },
  {
    id: 5,
    name: "Premium Medjool Dates",
    brand: "Imported",
    origin: "Middle East",
    category: "Nuts & Dates",
    icon: "🌴",
    description: "Large, succulent, and naturally sweet premium dates.",
  },
  {
    id: 6,
    name: "Roasted Pistachios",
    brand: "Antaki",
    origin: "Imported",
    category: "Nuts & Dates",
    icon: "🥜",
    description: "Perfectly salted and roasted premium pistachios.",
  },
  {
    id: 7,
    name: "Sour Cream & Onion",
    brand: "Pringles",
    origin: "USA/Imported",
    category: "Sweets & Snacks",
    icon: "🍟",
    description: "The classic iconic imported savory snack.",
  },
  {
    id: 8,
    name: "Goldbears Share Size",
    brand: "Haribo",
    origin: "Germany",
    category: "Sweets & Snacks",
    icon: "🧸",
    description: "The original gummy bears with juicy fruit flavors.",
  },
  {
    id: 9,
    name: "Bulk Chocolate Mix",
    brand: "Assorted",
    origin: "International",
    category: "Bulk",
    icon: "📦",
    description: "1kg pack of mixed imported miniature chocolates.",
  },
  {
    id: 10,
    name: "Toblerone Milk 100g",
    brand: "Toblerone",
    origin: "Switzerland",
    category: "Chocolates",
    icon: "🏔️",
    description: "Swiss milk chocolate with honey and almond nougat.",
  },
  {
    id: 11,
    name: "Biscoff Biscuits",
    brand: "Lotus",
    origin: "Belgium",
    category: "Sweets & Snacks",
    icon: "🍪",
    description: "Unique caramelized flavor and crunchy texture.",
  },
  {
    id: 12,
    name: "Nescafe Gold 200g",
    brand: "Nescafe",
    origin: "Imported",
    category: "Coffee",
    icon: "🏺",
    description: "Premium coffee extract with a rich aroma.",
  },
];

const categories = ["All", "Chocolates", "Coffee", "Nuts & Dates", "Sweets & Snacks", "Bulk"];

export default function FeaturedProducts() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="products" className="py-20 px-4 max-w-7xl mx-auto sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-accent mb-2">
          Hand-Picked Selection
        </span>
        <h2 className="font-poppins text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
          Featured Imported Items
        </h2>
        <div className="h-1 w-16 bg-primary mx-auto mt-4 rounded-full" />
        <p className="text-text-secondary mt-4 text-sm sm:text-base leading-relaxed">
          Discover a preview of our premium international catalog. These are some of our most popular items. 
          Tap any item to inquire about current stock and pricing via WhatsApp.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
        <div className="flex flex-wrap justify-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 border ${
                activeCategory === cat
                  ? "bg-primary text-white border-primary shadow-md"
                  : "bg-white text-text-secondary border-primary/10 hover:border-primary/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64 group">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-primary/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200 shadow-sm"
          />
          <svg
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary/50 group-focus-within:text-primary transition-colors duration-200"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const waMessage = `Hi Seagull Mart, I'm interested in the ${product.name} (${product.brand}) I saw on your website. Is it in stock?`;
            const waUrl = `https://wa.me/94764095180?text=${encodeURIComponent(waMessage)}`;

            return (
              <div
                key={product.id}
                className="group flex flex-col bg-white border border-primary/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300 animate-fade-in-up"
              >
                {/* Visual Header */}
                <div className="h-32 bg-gradient-to-br from-primary/5 via-accent/5 to-gold/5 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_center,rgba(242,183,5,0.1)_0%,transparent_70%)]" />
                  <span className="text-5xl group-hover:scale-125 transition-transform duration-500 z-10">
                    {product.icon}
                  </span>
                  <div className="absolute top-3 left-3 bg-white/80 backdrop-blur-md px-2 py-0.5 rounded-lg border border-primary/5 text-[9px] font-black uppercase tracking-wider text-primary">
                    {product.brand}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-primary text-white px-2 py-0.5 rounded-lg text-[9px] font-bold uppercase tracking-wider">
                    {product.origin}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-poppins text-base font-bold text-text-primary group-hover:text-primary transition-colors duration-200">
                    {product.name}
                  </h3>
                  <p className="text-text-secondary text-xs mt-2 leading-relaxed flex-1">
                    {product.description}
                  </p>
                  
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex items-center justify-center gap-2 py-2.5 bg-gold-light hover:bg-gold text-text-primary font-bold text-[11px] rounded-xl border border-gold/30 hover:border-gold shadow-sm transition-all duration-200"
                  >
                    <span>💬</span> Inquire on WhatsApp
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-primary/5 rounded-3xl border border-dashed border-primary/10">
          <p className="text-text-secondary font-medium">No products found matching your search.</p>
          <button 
            onClick={() => {setActiveCategory("All"); setSearchQuery("");}}
            className="mt-4 text-primary font-bold text-sm underline underline-offset-4"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* View More Footer */}
      <div className="mt-16 text-center">
        <p className="text-sm text-text-secondary mb-6">
          Looking for something specific? We stock hundreds of other items.
        </p>
        <a
          href="https://wa.me/94764095180?text=Hi%20Seagull%20Mart,%20can%20you%20send%20me%20a%20list%20or%20photos%20of%20your%20full%20inventory?"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white font-bold rounded-xl shadow-lg hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300"
        >
          View Full Price List via WhatsApp
        </a>
      </div>
    </section>
  );
}
