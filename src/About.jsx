// src/pages/About.jsx
import React from "react";
import { Link } from "react-router-dom";
const team = [
  {
    name: "Abdullah",
    role: "Project Lead & Frontend Developer",
    emoji: "👨‍💻",
    work: "Navbar, Hero Section, Homepage, Services, Routing",
    color: "bg-orange-50 border-orange-200",
    accent: "text-primary-500",
  },
  {
    name: "Arman",
    role: "Frontend Developer",
    emoji: "🧑‍💻",
    work: "Services Pages, Service Detail, Data Management",
    color: "bg-blue-50 border-blue-200",
    accent: "text-blue-500",
  },
  {
    name: "Sohan",
    role: "Frontend Developer",
    emoji: "👨‍🔧",
    work: "Booking System, Footer, How It Works, Testimonials",
    color: "bg-green-50 border-green-200",
    accent: "text-green-500",
  },
];

const stats = [
  { val: "50,000+", label: "Happy Customers", icon: "😊" },
  { val: "150+", label: "Services Available", icon: "🛠️" },
  { val: "2,000+", label: "Verified Professionals", icon: "✅" },
  { val: "4.8★", label: "Average Rating", icon: "⭐" },
];

const values = [
  {
    icon: "🛡️",
    title: "Trust & Safety",
    desc: "Every service provider is background checked, trained, and verified before joining our platform.",
  },
  {
    icon: "⚡",
    title: "Fast & Reliable",
    desc: "Book a service in under 60 seconds. Our professionals arrive on time, every time.",
  },
  {
    icon: "💰",
    title: "Fair Pricing",
    desc: "Transparent pricing with no hidden charges. You know exactly what you pay before booking.",
  },
  {
    icon: "🌟",
    title: "Quality Guaranteed",
    desc: "Not satisfied? We offer free re-service within 30 days. Your satisfaction is our priority.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">

      {/* ── HERO ── */}
      <section className="relative bg-gradient-to-br from-orange-50 via-white to-amber-50 pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-30 translate-x-1/3 -translate-y-1/3" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative">
          <span className="badge mb-6 inline-block">🏢 About Us</span>
          <h1 className="text-5xl md:text-6xl font-bold text-dark-100 font-display mb-6 leading-tight">
            We Are <span className="text-primary-500">Servico.xyz</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-10">
            Bangladesh's leading on-demand home service platform. We connect
            verified professionals with households to make everyday services
            fast, reliable, and affordable.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/services" className="btn-primary">
              Browse Services
            </Link>
            <Link to="/#how-it-works" className="btn-outline">
              How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-3xl font-bold text-primary-500 font-display">
                  {stat.val}
                </div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="badge mb-4 inline-block">Our Story</span>
              <h2 className="section-heading mb-6">
                Born From a Simple Frustration
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Finding a reliable plumber, electrician, or cleaning service in
                Dhaka was always a headache. You had to rely on word of mouth,
                haggle over prices, and hope the person actually showed up.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                We built Servico.xyz to solve exactly that. A platform where
                every professional is verified, every price is transparent, and
                every booking is just a few clicks away.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today we serve 50,000+ households across Dhaka, Chittagong, and
                beyond — with 150+ services and 2,000+ trusted professionals on
                our platform.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "🏠", label: "Home Services", count: "45+" },
                { icon: "🔌", label: "Appliance Repair", count: "30+" },
                { icon: "💆", label: "Beauty & Spa", count: "25+" },
                { icon: "🚗", label: "Vehicle Services", count: "20+" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="card p-6 text-center hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <div className="font-bold text-dark-100 font-display text-sm">
                    {item.label}
                  </div>
                  <div className="text-primary-500 font-bold text-lg mt-1">
                    {item.count}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="badge mb-4 inline-block">What We Stand For</span>
            <h2 className="section-heading">Our Core Values</h2>
            <p className="section-sub">
              Everything we do is guided by these four principles.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="card p-6 flex flex-col gap-4 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-3xl">
                  {value.icon}
                </div>
                <h3 className="font-bold text-dark-100 font-display text-lg">
                  {value.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="badge mb-4 inline-block">The People Behind It</span>
            <h2 className="section-heading">Meet Our Team</h2>
            <p className="section-sub">
              Three developers who built this platform from scratch.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member) => (
              <div
                key={member.name}
                className={`card p-8 flex flex-col items-center text-center border-2 ${member.color} hover:-translate-y-1 transition-all duration-300`}
              >
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-5xl shadow-md mb-5">
                  {member.emoji}
                </div>
                <h3 className={`font-bold font-display text-xl ${member.accent} mb-1`}>
                  {member.name}
                </h3>
                <p className="text-gray-700 font-semibold text-sm mb-3">
                  {member.role}
                </p>
                <div className="bg-white rounded-xl px-4 py-3 w-full">
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {member.work}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-orange-400">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
          <h2 className="text-4xl font-bold font-display mb-4">
            Ready to Book a Service?
          </h2>
          <p className="text-primary-100 text-lg mb-8">
            Join 50,000+ happy customers. Book in under 60 seconds.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/services"
              className="bg-white text-primary-600 font-bold px-8 py-4 rounded-xl hover:bg-primary-50 transition-colors shadow-lg"
            >
              Browse All Services
            </Link>
            <a
              href="tel:09610444000"
              className="border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors"
            >
              📞 Call Us Now
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
