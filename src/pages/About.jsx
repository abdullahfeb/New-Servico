// src/pages/About.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const team = [
  { name: "Md. Adnan Kabir", role: "CEO & Founder", avatar: "👨‍💼" },
  { name: "Tasmia Rahman", role: "Head of Operations", avatar: "👩‍💼" },
  { name: "Rashed Hossain", role: "CTO", avatar: "👨‍💻" },
  { name: "Nusrat Jahan", role: "Head of Marketing", avatar: "👩‍🎨" },
];

const values = [
  { icon: "🛡️", title: "Safety First", desc: "Every provider is background-checked, trained and verified before they can work on our platform." },
  { icon: "💯", title: "Quality Guaranteed", desc: "We stand behind every service with a 100% satisfaction guarantee or your money back." },
  { icon: "⚡", title: "Fast & Reliable", desc: "Book in under 60 seconds. Our providers arrive on time, every time." },
  { icon: "💰", title: "Transparent Pricing", desc: "No hidden charges, ever. What you see is what you pay." },
  { icon: "🌍", title: "Nationwide Coverage", desc: "Serving 50+ areas across Bangladesh with 15,000+ verified professionals." },
  { icon: "📞", title: "24/7 Support", desc: "Round the clock customer support via phone, chat, or email." },
];

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-gray-900 via-slate-800 to-primary-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block bg-primary-500/20 text-primary-300 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest mb-4">
            About Us
          </span>
          <h1 className="text-4xl md:text-5xl font-bold font-display mb-5 leading-tight">
            Bangladesh's #1 Home<br />Service Platform
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Servico.xyz connects you with verified, professional service providers for 150+ home services — fast, reliable, and affordable.
          </p>
        </div>
      </section>

      {/* Stats */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { val: "15,000+", label: "Service Providers" },
              { val: "2,00,000+", label: "Orders Served" },
              { val: "1,00,000+", label: "5-Star Reviews" },
              { val: "50+", label: "Areas Covered" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-bold text-primary-500 font-display">{stat.val}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission & Story */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <span className="text-xs font-semibold text-primary-500 uppercase tracking-widest">Our Mission</span>
              <h2 className="text-3xl font-bold text-dark-100 font-display mt-2 mb-5">
                Making quality home services accessible to all
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We started Servico.xyz with a simple belief: everyone deserves access to reliable, professional home services without the hassle of finding, vetting, and managing multiple contractors.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Today we're proud to be Bangladesh's leading on-demand service platform — connecting thousands of customers with verified professionals every single day.
              </p>
              <Link to="/services" className="btn-primary inline-block">
                Book a Service
              </Link>
            </div>
            <div className="relative">
              <img
                src="/images/services/gurbage collector.jpg"
                alt="Our team at work"
                className="rounded-2xl w-full h-72 object-cover shadow-xl"
              />
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl px-5 py-3 shadow-lg border border-gray-100">
                <div className="text-2xl font-bold text-primary-500 font-display">2019</div>
                <div className="text-xs text-gray-500">Founded in Dhaka</div>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-primary-500 uppercase tracking-widest">Why Choose Us</span>
            <h2 className="text-3xl font-bold text-dark-100 font-display mt-2">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <div className="text-3xl mb-3">{v.icon}</div>
                <h3 className="font-bold text-dark-100 font-display mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>

          {/* Team */}
          <div className="text-center mb-10">
            <span className="text-xs font-semibold text-primary-500 uppercase tracking-widest">Our People</span>
            <h2 className="text-3xl font-bold text-dark-100 font-display mt-2">Meet the Leadership Team</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {team.map((member) => (
              <div key={member.name} className="bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                  {member.avatar}
                </div>
                <h3 className="font-bold text-dark-100">{member.name}</h3>
                <p className="text-sm text-gray-400 mt-1">{member.role}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-primary-500 to-orange-400 rounded-3xl p-10 text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold font-display mb-3">Ready to experience the difference?</h2>
            <p className="text-primary-100 mb-6">Join 2,00,000+ happy customers across Bangladesh.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/services" className="bg-white text-primary-600 font-bold px-8 py-3 rounded-xl hover:bg-primary-50 transition-colors shadow-md">
                Browse Services
              </Link>
              <Link to="/contact" className="border-2 border-white text-white font-bold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
