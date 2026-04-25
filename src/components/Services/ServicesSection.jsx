// src/components/Services/ServicesSection.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { services, categories } from "../../data/services";
import StarRating from "../common/StarRating";

export default function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? services.slice(0, 8)
      : services.filter((s) => s.category === activeCategory);

  return (
    <section className="py-24 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="badge mb-4">Our Services</span>
          <h2 className="section-heading">What Would You Like Fixed?</h2>
          <p className="section-sub">
            From repairs to relaxation — find everything you need from vetted professionals.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
              activeCategory === "all"
                ? "bg-primary-500 text-white shadow-md"
                : "bg-gray-100 text-gray-600 hover:bg-primary-50 hover:text-primary-600"
            }`}
          >
            All Services
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat.id
                  ? "bg-primary-500 text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-primary-50 hover:text-primary-600"
              }`}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        {/* Service Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* View all */}
        <div className="text-center mt-12">
          <Link to="/services" className="btn-outline">
            View All 150+ Services →
          </Link>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }) {
  return (
    <Link
      to={`/services/${service.id}`}
      className="card group p-6 flex flex-col hover:-translate-y-2 transition-all duration-300 cursor-pointer h-full"
    >
      {/* Image/Icon - half height */}
      <div className="flex-1 min-h-[140px] mb-4">
        <div className="w-full h-full bg-primary-50 rounded-2xl overflow-hidden group-hover:bg-primary-100 transition-colors">
          {service.image ? (
            <img 
              src={service.image} 
              alt={service.title} 
              className="w-full h-full object-cover" 
              loading="lazy" 
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl p-4 bg-gradient-to-br from-primary-100 to-primary-200">
              {service.icon}
            </div>
          )}
        </div>
      </div>

      {/* Popular badge overlay if needed */}
      {service.popular && (
        <span className="absolute top-3 right-3 text-xs bg-amber-100 text-amber-700 font-semibold px-2.5 py-1 rounded-full shadow-lg">
          🔥 Popular
        </span>
      )}

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <h3 className="font-bold text-dark-100 font-display text-xl group-hover:text-primary-500 transition-colors leading-tight mb-2">
          {service.title}
        </h3>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2 flex-1">{service.subtitle}</p>
        
        <div className="flex items-center gap-2 mb-4">
          <StarRating rating={service.rating} />
          <span className="text-sm text-gray-400">({service.reviews.toLocaleString()})</span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100 mt-auto">
          <div>
            <span className="text-xs text-gray-400 block">Starting from</span>
            <div className="font-bold text-primary-500 font-display text-2xl">৳{service.price}</div>
          </div>
          <span className="text-sm text-gray-500 bg-gray-50 px-3 py-2 rounded-lg font-medium whitespace-nowrap">
            ⏱ {service.duration}
          </span>
        </div>
      </div>
    </Link>
  );
}
