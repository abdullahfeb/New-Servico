// src/pages/Home.jsx
import React, { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Hero from "../components/Hero/Hero";
import HowItWorks from "../components/HowItWorks/HowItWorks";
import Testimonials from "../components/Testimonials/Testimonials";
import FAQ from "../components/FAQ";
import { services, stats, categories } from "../data/services";
import StarRating from "../components/common/StarRating";

// ─── Horizontal scrollable row of service cards ──────────────────────────────
function ServiceRow({ title, items, viewAllCat }) {
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 220, behavior: "smooth" });
    }
  };

  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg md:text-xl font-bold text-dark-100 font-display">{title}</h2>
        <Link
          to={viewAllCat ? `/services?cat=${viewAllCat}` : "/services"}
          className="text-sm text-primary-500 font-semibold hover:text-primary-700 flex items-center gap-1"
        >
          View All
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
      <div className="relative">
        <button
          onClick={() => scroll(-1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 w-8 h-8 bg-white border border-gray-200 rounded-full shadow-md flex items-center justify-center hover:bg-primary-50 transition-all hidden md:flex"
        >
          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div ref={scrollRef} className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
          {items.map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.id}`}
              className="flex-shrink-0 w-44 group"
            >
              <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all hover:-translate-y-1 duration-200">
                <div className="h-28 bg-primary-50 overflow-hidden">
                  {service.image ? (
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-3xl">{service.icon}</div>
                  )}
                </div>
                <div className="p-3">
                  <p className="text-sm font-semibold text-dark-100 leading-tight line-clamp-2 group-hover:text-primary-600 transition-colors">
                    {service.title}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <button
          onClick={() => scroll(1)}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 w-8 h-8 bg-white border border-gray-200 rounded-full shadow-md flex items-center justify-center hover:bg-primary-50 transition-all hidden md:flex"
        >
          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

// ─── Safety Badges section ────────────────────────────────────────────────────
function SafetySection() {
  const badges = [
    { icon: "😷", title: "Ensuring Masks", desc: "All our professionals wear masks on every visit" },
    { icon: "🕐", title: "24/7 Support", desc: "Round the clock customer support available" },
    { icon: "🧴", title: "Sanitising Hands & Equipment", desc: "Full sanitisation before and after every service" },
    { icon: "🧤", title: "Ensuring Gloves", desc: "All experts use safety gloves during service" },
  ];
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-xs font-semibold text-primary-500 uppercase tracking-widest mb-2">WHY CHOOSE US</p>
            <h2 className="text-2xl md:text-3xl font-bold text-dark-100 font-display mb-8">
              Because we care about your safety..
            </h2>
            <div className="grid grid-cols-2 gap-5">
              {badges.map((b) => (
                <div key={b.title} className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                    {b.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-dark-100">{b.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src="/images/services/gurbage collector.jpg"
              alt="Safety first"
              className="rounded-2xl w-full h-72 object-cover shadow-xl"
            />
            <div className="absolute bottom-4 left-4 bg-white rounded-xl px-4 py-2 shadow-lg flex items-center gap-2">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-sm">✓</div>
              <div>
                <p className="text-xs font-bold text-dark-100">Safety Certified</p>
                <p className="text-xs text-gray-500">All providers verified</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Stats Counter ────────────────────────────────────────────────────────────
function StatsSection() {
  return (
    <div className="bg-white border-y border-gray-100 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-3 gap-6 text-center">
          {[
            { val: "15,000+", label: "Service Providers" },
            { val: "2,00,000+", label: "Orders Served" },
            { val: "1,00,000+", label: "5 Star Received" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl md:text-4xl font-bold text-dark-100 font-display">{stat.val}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── App Download CTA ─────────────────────────────────────────────────────────
function AppDownload() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs font-semibold text-primary-500 uppercase tracking-widest mb-2">DOWNLOAD OUR APP</p>
        <h2 className="text-2xl md:text-3xl font-bold text-dark-100 font-display mb-2">
          Any Service, Any Time, Anywhere.
        </h2>
        <p className="text-gray-500 mb-6">Give us your mobile number. You'll get an SMS with the app download link.</p>
        <div className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto mb-6">
          <input
            type="tel"
            placeholder="Type your mobile number"
            className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary-400"
          />
          <button className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all whitespace-nowrap">
            Get the app
          </button>
        </div>
        <div className="flex justify-center gap-4">
          <a href="#" className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-900 transition-colors">
            <span className="text-lg">▶️</span>
            <div className="text-left">
              <div className="text-xs text-gray-400">Get it on</div>
              <div className="font-semibold text-sm">Google Play</div>
            </div>
          </a>
          <a href="#" className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-900 transition-colors">
            <span className="text-lg">🍎</span>
            <div className="text-left">
              <div className="text-xs text-gray-400">Download on</div>
              <div className="font-semibold text-sm">App Store</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Contact CTA bottom bar ───────────────────────────────────────────────────
function ContactCTA() {
  return (
    <div className="bg-white border-t border-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-gray-700 font-medium">Can't find your desired service? Let us know 24/7 in 16516.</p>
        <div className="flex gap-3">
          <Link to="/contact" className="bg-primary-500 hover:bg-primary-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all">
            Request a service
          </Link>
          <a href="tel:16516" className="flex items-center gap-2 border-2 border-primary-500 text-primary-600 font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-primary-50 transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            16516
          </a>
        </div>
      </div>
    </div>
  );
}

// ─── Main Home Page ───────────────────────────────────────────────────────────
export default function Home() {
  const forHomeServices = services.filter(s =>
    ["electric", "shifting", "cleaning", "painting"].includes(s.category)
  ).slice(0, 6);

  const recommendedServices = services.filter(s => s.popular).slice(0, 6);
  const trendingServices = services.filter(s => s.rating >= 4.8).slice(0, 6);

  return (
    <>
      <Hero />

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* For Your Home */}
        <ServiceRow
          title="For Your Home"
          items={forHomeServices}
          viewAllCat="electric"
        />

        {/* Recommended */}
        <ServiceRow
          title="Recommended"
          items={recommendedServices}
        />

        {/* Trending */}
        <ServiceRow
          title="Trending"
          items={trendingServices}
        />
      </div>

      <SafetySection />
      <StatsSection />
      <HowItWorks />
      <Testimonials />
      <AppDownload />
      <FAQ />
      <ContactCTA />
    </>
  );
}
