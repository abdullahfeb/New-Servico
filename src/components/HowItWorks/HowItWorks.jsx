// src/components/HowItWorks/HowItWorks.jsx
import React from "react";
import { Link } from "react-router-dom";

const steps = [
  {
    step: 1,
    icon: "🔍",
    title: "Select the Service",
    desc: "Pick the service you are looking for — from the website or the app.",
    color: "bg-primary-500",
  },
  {
    step: 2,
    icon: "📅",
    title: "Pick your schedule",
    desc: "Pick your convenient date and time to avail the service. Pick the service provider based on their rating.",
    color: "bg-primary-500",
  },
  {
    step: 3,
    icon: "✅",
    title: "Place Your Order & Relax",
    desc: "Review and place the order. Now just sit back and relax. We'll assign the expert service provider's schedule for you.",
    color: "bg-primary-500",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 bg-white" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: app mockup / illustration */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative">
              {/* Phone mockup */}
              <div className="w-64 h-96 bg-gradient-to-br from-gray-900 to-gray-800 rounded-[2.5rem] shadow-2xl p-3 border-4 border-gray-700">
                <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden">
                  {/* Mock app screen */}
                  <div className="bg-primary-500 h-20 flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="font-bold text-sm">Servico.xyz</div>
                      <div className="text-xs text-primary-100">Your Personal Assistant</div>
                    </div>
                  </div>
                  <div className="p-4 space-y-3">
                    {["AC Servicing", "Home Cleaning", "Salon Care", "Plumbing"].map((s) => (
                      <div key={s} className="flex items-center gap-2 bg-gray-50 rounded-xl p-2.5">
                        <div className="w-8 h-8 bg-primary-100 rounded-lg" />
                        <div>
                          <div className="h-2 bg-gray-200 rounded w-20 mb-1" />
                          <div className="h-1.5 bg-gray-100 rounded w-14" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -right-6 top-10 bg-white rounded-xl px-4 py-2.5 shadow-lg border border-gray-100">
                <div className="text-xs text-gray-500">Order Confirmed</div>
                <div className="text-sm font-bold text-green-600">✓ Booking #7821</div>
              </div>
              <div className="absolute -left-6 bottom-16 bg-white rounded-xl px-4 py-2.5 shadow-lg border border-gray-100">
                <div className="text-xs text-gray-500">Provider arriving in</div>
                <div className="text-sm font-bold text-primary-500">⏱ 12 minutes</div>
              </div>
            </div>
          </div>

          {/* Right: steps */}
          <div>
            <p className="text-xs font-semibold text-primary-500 uppercase tracking-widest mb-2">HOW IT WORKS</p>
            <h2 className="text-2xl md:text-3xl font-bold text-dark-100 font-display mb-8">
              Easiest way to get a service
            </h2>
            <div className="space-y-6">
              {steps.map((step, idx) => (
                <div key={step.step} className="flex items-start gap-4">
                  {/* Number circle */}
                  <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-md shadow-primary-200">
                    {step.step}
                  </div>
                  {/* Connector line */}
                  <div className="flex-1">
                    <h3 className="font-bold text-dark-100 font-display mb-1">{step.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/services" className="btn-primary">
                Book a Service
              </Link>
              <a href="tel:16516" className="btn-outline flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call 16516
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
