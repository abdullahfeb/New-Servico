// src/components/Hero/Hero.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { categories } from "../../data/services";

export default function Hero() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/services?q=${encodeURIComponent(search)}`);
  };

  const topCategories = [
    { id: "ac-repair", label: "AC Repair Services", icon: "❄️" },
    { id: "appliance", label: "Appliance Repair", icon: "🔌" },
    { id: "cleaning", label: "Cleaning Solution", icon: "🧹" },
    { id: "beauty", label: "Beauty & Wellness", icon: "💆" },
    { id: "shifting", label: "Shifting", icon: "📦" },
    { id: "health", label: "Health & Care", icon: "🏥" },
    { id: "gadget", label: "Electronics", icon: "💻" },
  ];

  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 min-h-[400px] flex flex-col justify-center overflow-hidden">
      {/* Background overlay pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      {/* Hero image overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/services/constructor.jpg')", opacity: 0.2 }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight font-display mb-3">
          Your Personal Assistant
        </h1>
        <p className="text-gray-300 text-base md:text-lg mb-8">
          One-stop solution for your services. Order any service, anytime.
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex shadow-2xl rounded-2xl overflow-hidden mb-10">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Find your service here e.g. AC, Car, Facial ..."
            className="flex-1 px-5 py-4 text-gray-700 outline-none bg-white text-sm"
          />
          <button
            type="submit"
            className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-4 font-semibold text-sm transition-colors whitespace-nowrap flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Search
          </button>
        </form>

        {/* Quick Search Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          <span className="text-gray-400 text-sm self-center">Quick Search:</span>
          {["AC Servicing", "Home Cleaning", "Salon Care", "Plumbing", "Laptop Repair"].map((term) => (
            <button
              key={term}
              onClick={() => navigate(`/services?q=${encodeURIComponent(term)}`)}
              className="text-xs bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full px-3 py-1.5 transition-all"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* Category icons row */}
      <div className="relative bg-white border-t border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between overflow-x-auto scrollbar-hide gap-4 pb-1">
            {topCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => navigate(`/services?cat=${cat.id}`)}
                className="flex flex-col items-center gap-1.5 min-w-[70px] group"
              >
                <div className="w-12 h-12 bg-primary-50 group-hover:bg-primary-100 rounded-xl flex items-center justify-center text-2xl transition-all group-hover:scale-110">
                  {cat.icon}
                </div>
                <span className="text-xs text-gray-600 group-hover:text-primary-600 font-medium text-center leading-tight whitespace-nowrap">
                  {cat.label.split(" ").slice(0, 2).join(" ")}
                </span>
              </button>
            ))}
            <button
              onClick={() => navigate("/services")}
              className="flex flex-col items-center gap-1.5 min-w-[70px] group"
            >
              <div className="w-12 h-12 bg-gray-100 group-hover:bg-gray-200 rounded-xl flex items-center justify-center transition-all group-hover:scale-110">
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </div>
              <span className="text-xs text-gray-600 group-hover:text-primary-600 font-medium">All Services</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
