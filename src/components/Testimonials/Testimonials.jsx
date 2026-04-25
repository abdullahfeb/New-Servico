// src/components/Testimonials/Testimonials.jsx
import React, { useState } from "react";
import { testimonials } from "../../data/services";
import StarRating from "../common/StarRating";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-24 bg-white" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="badge mb-4">Customer Stories</span>
          <h2 className="section-heading">What Our Customers Say</h2>
          <p className="section-sub">
            Real reviews from real customers. We let our service quality speak for itself.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={t.id}
              onClick={() => setActive(idx)}
              className={`card p-6 cursor-pointer transition-all duration-300 ${
                active === idx
                  ? "border-primary-300 shadow-xl ring-2 ring-primary-200 -translate-y-1"
                  : "hover:-translate-y-1"
              }`}
            >
              {/* Quote */}
              <div className="text-4xl text-primary-200 font-serif leading-none mb-3">"</div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{t.text}</p>

              {/* Rating */}
              <StarRating rating={t.rating} />

              {/* Author */}
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-50">
                <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center text-xl">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-dark-100 text-sm">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: "🛡️", title: "Verified Professionals", desc: "Background checked & trained" },
            { icon: "💰", title: "Best Price Guarantee", desc: "No hidden charges, ever" },
            { icon: "⚡", title: "Fast Booking", desc: "Book in under 60 seconds" },
            { icon: "🔁", title: "Free Reschedule", desc: "Reschedule up to 4hrs before" },
          ].map((badge) => (
            <div key={badge.title} className="flex flex-col items-center gap-2 p-5">
              <div className="text-4xl">{badge.icon}</div>
              <div className="font-bold text-dark-100 font-display text-sm">{badge.title}</div>
              <div className="text-xs text-gray-400">{badge.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
