// src/pages/ServiceDetail.jsx
import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { services, categories } from "../data/services";
import StarRating from "../components/common/StarRating";
import { useAuth } from "../contexts/AuthContext";

const mockReviews = [
  { id: 1, name: "Ahnaf Luvne", rating: 5, date: "4 July, 2025", text: "Perfect rating! The technician was very professional, always on time. No complaints. 5 stars.", avatar: "👤" },
  { id: 2, name: "Puspita Farzana", rating: 4, date: "14 December, 2024", text: "Very good service. The provider was efficient and got the work done quickly. Will use again!", avatar: "👤" },
  { id: 3, name: "Khalid Hasan", rating: 5, date: "2 November, 2024", text: "Amazing service! Arrived on time, very professional and did a thorough job. Highly recommended.", avatar: "👤" },
];

const ratingBreakdown = [
  { stars: 5, pct: 75 },
  { stars: 4, pct: 15 },
  { stars: 3, pct: 7 },
  { stars: 2, pct: 2 },
  { stars: 1, pct: 1 },
];

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const service = services.find((s) => s.id === parseInt(id));
  const [activeTab, setActiveTab] = useState("overview");
  const [faqOpen, setFaqOpen] = useState(null);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="text-7xl">😕</div>
        <h2 className="text-2xl font-bold text-dark-100 font-display">Service Not Found</h2>
        <p className="text-gray-500">The service you're looking for doesn't exist.</p>
        <Link to="/services" className="btn-primary mt-2">Browse All Services</Link>
      </div>
    );
  }

  const cat = categories.find((c) => c.id === service.category);
  const related = services.filter((s) => s.category === service.category && s.id !== service.id).slice(0, 3);

  const tabs = ["Overview", "FAQ", "How to Order", "Review", "Details"];

  const handleBookNow = () => {
    if (!user) { navigate("/login"); return; }
    navigate(`/book/${service.id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-400">
            <Link to="/" className="hover:text-primary-500 transition-colors">Home</Link>
            <span>/</span>
            {cat && (
              <>
                <Link to={`/services?cat=${service.category}`} className="hover:text-primary-500 transition-colors">{cat.label}</Link>
                <span>/</span>
              </>
            )}
            <span className="text-dark-100 font-medium">{service.title}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Hero section */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left: image */}
            <div className="h-64 lg:h-80 bg-gray-100 overflow-hidden">
              {service.image ? (
                <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-6xl">{service.icon}</div>
              )}
            </div>
            {/* Right: info */}
            <div className="p-6 lg:p-8 flex flex-col">
              <div className="flex items-start gap-3 mb-3">
                <h1 className="text-2xl lg:text-3xl font-bold text-dark-100 font-display flex-1">{service.title}</h1>
                {service.popular && (
                  <span className="text-xs bg-amber-100 text-amber-700 font-semibold px-3 py-1 rounded-full flex-shrink-0">
                    🔥 Popular
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 mb-4">
                <StarRating rating={service.rating} size="lg" />
                <span className="font-bold text-lg text-dark-100">{service.rating}</span>
                <span className="text-gray-400 text-sm">{service.reviews.toLocaleString()}+ reviews on {service.reviews > 1000 ? "8 services" : "4 services"}</span>
              </div>

              {/* Sub-services selector */}
              <div className="flex-1 mb-5">
                <p className="text-sm font-semibold text-gray-700 mb-2">Select a service</p>
                <div className="bg-primary-50 rounded-xl p-3 border border-primary-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm text-dark-100">{service.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">Starts from</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-primary-500">৳{service.price}</div>
                      <div className="text-xs text-gray-400">⏱ {service.duration}</div>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleBookNow}
                className="w-full btn-primary py-3.5 text-base rounded-xl"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-6">
          <div className="flex border-b border-gray-100 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase().replace(/ /g, "-"))}
                className={`px-5 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
                  activeTab === tab.toLowerCase().replace(/ /g, "-")
                    ? "border-primary-500 text-primary-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div>
                <h2 className="text-xl font-bold text-dark-100 font-display mb-4">Overview of {service.title}</h2>
                <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>

                <h3 className="font-bold text-dark-100 mb-3">Why take our {service.title.toLowerCase()} service?</h3>
                <ul className="space-y-2 mb-6">
                  {service.includes.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <span className="w-5 h-5 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>

                {/* COVID prep */}
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 mt-6">
                  <h3 className="font-bold text-blue-900 mb-3">Preparations against COVID-19</h3>
                  <p className="text-sm text-blue-700 mb-3">We are well equipped and well prepared to protect your health and hygiene while you. Our preparations include:</p>
                  <ul className="space-y-1.5">
                    {["Checked Health condition of service specialist", "Ensuring use of masks, hand sanitisers, gloves, etc", "Disinfecting equipments before and after the work", "Maintaining social distancing"].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-blue-700">
                        <span className="text-blue-500 mt-0.5">•</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* FAQ Tab */}
            {activeTab === "faq" && (
              <div>
                <h2 className="text-xl font-bold text-dark-100 font-display mb-5">FAQ</h2>
                {service.faq && service.faq.length > 0 ? (
                  <div className="space-y-3">
                    {service.faq.map((item, i) => (
                      <div key={i} className="border border-gray-100 rounded-xl overflow-hidden">
                        <button
                          onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                          className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-medium text-dark-100 text-sm">{item.q}</span>
                          <svg className={`w-4 h-4 text-gray-400 transition-transform flex-shrink-0 ml-3 ${faqOpen === i ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        {faqOpen === i && (
                          <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">{item.a}</div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {[
                      { q: "What type of material will be used?", a: "Our experts use high quality branded materials that come with a manufacturer warranty." },
                      { q: "How long will it take to provide service after confirmation?", a: "We provide service as quickly as possible. It's like magic, but real!" },
                      { q: "For mosquito net, what material will be used? Is magic net?", a: "We use premium quality materials. You can specify your preference when booking." },
                      { q: "Are the prices fixed?", a: "The starting prices are fixed. Final price may vary based on scope of work assessed during visit." },
                      { q: "Can I change the order or specification?", a: "Yes, you can update specifications up to 4 hours before the scheduled service." },
                    ].map((item, i) => (
                      <div key={i} className="border border-gray-100 rounded-xl overflow-hidden">
                        <button
                          onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                          className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-medium text-dark-100 text-sm">{item.q}</span>
                          <svg className={`w-4 h-4 text-gray-400 transition-transform flex-shrink-0 ml-3 ${faqOpen === i ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7 7-7-7" />
                          </svg>
                        </button>
                        {faqOpen === i && (
                          <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">{item.a}</div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* How to Order Tab */}
            {activeTab === "how-to-order" && (
              <div>
                <h2 className="text-xl font-bold text-dark-100 font-display mb-5">How to order</h2>
                <div className="space-y-4">
                  {[
                    { step: "1", title: "Select service", desc: "From the category, select the service you are looking for." },
                    { step: "2", title: "Book your schedule", desc: "Select your appointment time slot." },
                    { step: "3", title: "Place order", desc: "Confirm your order by clicking 'Place order'." },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-4 p-4 bg-primary-50 rounded-xl">
                      <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <p className="font-semibold text-dark-100">{item.title}</p>
                        <p className="text-sm text-gray-500 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Review Tab */}
            {activeTab === "review" && (
              <div>
                <h2 className="text-xl font-bold text-dark-100 font-display mb-5">
                  Review of {service.title}
                </h2>
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  {/* Rating summary */}
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="text-6xl font-bold text-dark-100">{service.rating}</div>
                      <StarRating rating={service.rating} size="lg" />
                      <div className="text-sm text-gray-400 mt-1">{service.reviews.toLocaleString()} reviews</div>
                    </div>
                    <div className="flex-1 space-y-1.5">
                      {ratingBreakdown.map((r) => (
                        <div key={r.stars} className="flex items-center gap-2">
                          <span className="text-xs text-gray-500 w-6">{r.stars}★</span>
                          <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                            <div
                              className="bg-amber-400 h-full rounded-full"
                              style={{ width: `${r.pct}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-400 w-8">{r.pct}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Review list */}
                <div className="space-y-4">
                  {mockReviews.map((rev) => (
                    <div key={rev.id} className="border border-gray-100 rounded-xl p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-lg">{rev.avatar}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-sm text-dark-100">{rev.name}</span>
                            <StarRating rating={rev.rating} />
                          </div>
                          <p className="text-xs text-gray-400 mb-2">{rev.date}</p>
                          <p className="text-sm text-gray-600 leading-relaxed">{rev.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  <button className="w-full text-center text-sm text-primary-500 font-semibold py-3 border border-primary-200 rounded-xl hover:bg-primary-50 transition-colors">
                    View All Reviews
                  </button>
                </div>
              </div>
            )}

            {/* Details Tab */}
            {activeTab === "details" && (
              <div>
                <h2 className="text-xl font-bold text-dark-100 font-display mb-5">Details</h2>
                <div className="prose prose-sm max-w-none text-gray-600">
                  <p className="mb-4">{service.description}</p>
                  <h3 className="font-bold text-dark-100 mb-3">What's Included</h3>
                  <ul className="space-y-2 mb-4">
                    {service.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-primary-500 mt-0.5">•</span>{item}
                      </li>
                    ))}
                  </ul>
                  <h3 className="font-bold text-dark-100 mb-3">Pricing & Payment</h3>
                  <ul className="space-y-1.5 text-sm">
                    <li>• Pricing is based on minimum quantity. Extra will be added if scope increases.</li>
                    <li>• Payment after delivery — cash, bKash, Nagad, or bank card accepted.</li>
                    <li>• Note To Customer: If any delay happens by customer (30 mins+) extra charge may apply.</li>
                  </ul>
                  <h3 className="font-bold text-dark-100 mt-5 mb-3">Pre-Service Instruction</h3>
                  <ul className="space-y-1.5 text-sm">
                    <li>• <strong>Service booking:</strong> 8 hours prior to visit</li>
                    <li>• <strong>Service duration:</strong> Depends on project size and material availability</li>
                    <li>• <strong>Service availability:</strong> 9 am to 6 pm</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Services */}
        {related.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-bold text-dark-100 font-display mb-5">You May Also Like</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {related.map((s) => (
                <Link
                  key={s.id}
                  to={`/services/${s.id}`}
                  className="card p-4 group hover:-translate-y-1 transition-all"
                >
                  <div className="h-28 bg-primary-50 rounded-xl overflow-hidden mb-3">
                    {s.image ? (
                      <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-3xl">{s.icon}</div>
                    )}
                  </div>
                  <p className="font-semibold text-sm text-dark-100 group-hover:text-primary-500 transition-colors">{s.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">Starting from <span className="text-primary-500 font-semibold">৳{s.price}</span></p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Available locations */}
        <div className="mt-10 bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-dark-100 font-display mb-4">We are also available in</h2>
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-y-2 gap-x-4">
            {["Gulshan", "Mohammadpur", "Dhanmondi", "Mirpur", "Uttara", "Banani", "Jatrabari", "Chittagong", "Bashundhara R/A", "Khilgaon", "Tejgaon", "Farmgate", "Badda", "Ramna"].map((loc) => (
              <span key={loc} className="text-xs text-gray-500 hover:text-primary-500 cursor-pointer transition-colors">{loc}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
