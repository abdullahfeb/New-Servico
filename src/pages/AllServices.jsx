// src/pages/AllServices.jsx
import React, { useState, useEffect, useRef } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { services, categories } from "../data/services";
import StarRating from "../components/common/StarRating";

export default function AllServices() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [activeCategory, setActiveCategory] = useState(searchParams.get("cat") || "all");
  const [sortBy, setSortBy] = useState("popular");
  const [priceRange, setPriceRange] = useState("all");
  const sectionRefs = useRef({});

  // Sync URL
  useEffect(() => {
    const params = {};
    if (search) params.q = search;
    if (activeCategory !== "all") params.cat = activeCategory;
    setSearchParams(params, { replace: true });
  }, [search, activeCategory, setSearchParams]);

  // Scroll to category when sidebar clicked
  const scrollToCategory = (catId) => {
    setActiveCategory(catId);
    if (catId === "all") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (sectionRefs.current[catId]) {
      sectionRefs.current[catId].scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Filter
  let filtered = services.filter((s) => {
    const matchSearch =
      !search ||
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.subtitle.toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "all" || s.category === activeCategory;
    const matchPrice =
      priceRange === "all" ||
      (priceRange === "low" && s.price < 500) ||
      (priceRange === "mid" && s.price >= 500 && s.price < 1000) ||
      (priceRange === "high" && s.price >= 1000);
    return matchSearch && matchCat && matchPrice;
  });

  if (sortBy === "popular") filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);
  if (sortBy === "price-low") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === "price-high") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  // Group by category for "all" view
  const groupedByCategory = categories.map((cat) => ({
    ...cat,
    items: filtered.filter((s) => s.category === cat.id),
  })).filter((cat) => cat.items.length > 0);

  const isSearchActive = search.trim() !== "";
  const showGrouped = activeCategory === "all" && !isSearchActive;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <h1 className="text-2xl font-bold text-dark-100 font-display">All Services</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Search bar */}
        <div className="flex gap-0 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-6">
          <span className="flex items-center px-4 text-gray-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Find your service here e.g. AC, Car, Facial ..."
            className="flex-1 py-3.5 pr-4 text-gray-700 outline-none text-sm bg-transparent"
          />
          {search && (
            <button onClick={() => setSearch("")} className="px-4 text-gray-400 hover:text-gray-700 text-xl">×</button>
          )}
          <button className="bg-primary-500 hover:bg-primary-600 text-white px-5 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* ── Sidebar ── */}
          <aside className="w-full lg:w-56 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm sticky top-28 overflow-hidden">
              <button
                onClick={() => scrollToCategory("all")}
                className={`w-full text-left text-sm px-4 py-3 font-semibold flex items-center gap-2 transition-all border-b border-gray-100 ${
                  activeCategory === "all" ? "bg-primary-50 text-primary-600" : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span>🏠</span> All Services
              </button>
              {categories.map((cat) => {
                const count = services.filter((s) => s.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    onClick={() => scrollToCategory(cat.id)}
                    className={`w-full text-left text-sm px-4 py-2.5 flex items-center gap-2 transition-all border-b border-gray-50 last:border-0 ${
                      activeCategory === cat.id
                        ? "bg-primary-50 text-primary-600 font-semibold"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
                    }`}
                  >
                    <span className="text-base">{cat.icon}</span>
                    <span className="flex-1 leading-tight text-xs">{cat.label}</span>
                    <span className="text-xs text-gray-400 bg-gray-100 rounded-full px-1.5 py-0.5">{count}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* ── Main Content ── */}
          <div className="flex-1 min-w-0">
            {/* Sort / filter bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <p className="text-sm text-gray-500">
                Showing <span className="font-semibold text-dark-100">{filtered.length}</span> services
              </p>
              <div className="flex items-center gap-3 flex-wrap">
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="text-sm border border-gray-200 rounded-xl px-3 py-2 outline-none bg-white text-gray-700"
                >
                  <option value="all">All Prices</option>
                  <option value="low">Under ৳500</option>
                  <option value="mid">৳500 – ৳1000</option>
                  <option value="high">Above ৳1000</option>
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm border border-gray-200 rounded-xl px-3 py-2 outline-none bg-white text-gray-700"
                >
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                {(search || activeCategory !== "all" || priceRange !== "all") && (
                  <button
                    onClick={() => { setSearch(""); setActiveCategory("all"); setPriceRange("all"); }}
                    className="text-sm text-primary-500 font-semibold hover:text-primary-700 px-3 py-2 rounded-xl hover:bg-primary-50 transition-all"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Results */}
            {filtered.length === 0 ? (
              <div className="text-center py-24 bg-white rounded-2xl border border-gray-100">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="font-bold text-dark-100 text-xl font-display mb-2">No services found</h3>
                <p className="text-gray-500 text-sm mb-6">Try different keywords or adjust your filters.</p>
                <button
                  onClick={() => { setSearch(""); setActiveCategory("all"); setPriceRange("all"); }}
                  className="btn-primary"
                >
                  Clear Filters
                </button>
              </div>
            ) : showGrouped ? (
              // Grouped by category view (like sheba.xyz "All Services" page)
              <div className="space-y-10">
                {groupedByCategory.map((cat) => (
                  <div key={cat.id} ref={(el) => (sectionRefs.current[cat.id] = el)}>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xl">{cat.icon}</span>
                      <h2 className="text-lg font-bold text-dark-100 font-display">{cat.label}</h2>
                    </div>

                    {/* Featured 3 */}
                    <div className="grid grid-cols-3 gap-4 mb-3">
                      {cat.items.slice(0, 3).map((service) => (
                        <FeaturedCard key={service.id} service={service} />
                      ))}
                    </div>

                    {/* Sub-service list links */}
                    {cat.items.length > 3 && (
                      <div className="bg-white rounded-xl border border-gray-100 p-3">
                        <p className="text-xs font-semibold text-gray-400 mb-2">All {cat.label.toLowerCase()} services</p>
                        <div className="flex flex-wrap gap-x-6 gap-y-1">
                          {cat.items.map((s) => (
                            <Link
                              key={s.id}
                              to={`/services/${s.id}`}
                              className="text-sm text-gray-600 hover:text-primary-600 transition-colors py-0.5"
                            >
                              {s.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              // Flat grid view (search / category filter active)
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Featured card (top 3 in grouped view) ────────────────────────────────────
function FeaturedCard({ service }) {
  return (
    <Link
      to={`/services/${service.id}`}
      className="group block bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
    >
      <div className="h-28 bg-primary-50 overflow-hidden">
        {service.image ? (
          <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-3xl">{service.icon}</div>
        )}
      </div>
      <div className="p-3">
        <p className="text-sm font-semibold text-dark-100 leading-tight group-hover:text-primary-600 transition-colors line-clamp-2">{service.title}</p>
      </div>
    </Link>
  );
}

// ─── Service card (flat view) ─────────────────────────────────────────────────
function ServiceCard({ service }) {
  return (
    <Link
      to={`/services/${service.id}`}
      className="card group p-5 flex gap-4 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
    >
      <div className="w-20 h-20 bg-primary-50 rounded-xl overflow-hidden flex-shrink-0">
        {service.image ? (
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-2xl">{service.icon}</div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-dark-100 font-display text-sm group-hover:text-primary-500 transition-colors leading-tight">
            {service.title}
          </h3>
          {service.popular && (
            <span className="text-xs bg-amber-50 text-amber-600 font-semibold px-2 py-0.5 rounded-full flex-shrink-0">
              🔥
            </span>
          )}
        </div>
        <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{service.subtitle}</p>
        <div className="flex items-center gap-1.5 mt-1.5">
          <StarRating rating={service.rating} />
          <span className="text-xs text-gray-400">({service.reviews.toLocaleString()})</span>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-primary-500 font-bold text-sm">৳{service.price}</span>
          <span className="text-xs text-gray-400">⏱ {service.duration}</span>
        </div>
      </div>
    </Link>
  );
}
