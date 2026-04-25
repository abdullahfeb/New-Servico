// src/components/Footer/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";

const footerLinks = {
  Services: ["Home Repair", "Cleaning", "Beauty & Spa", "Appliances", "Pest Control", "Moving"],
  Company: ["About Us", "Careers", "Press", "Blog", "Partners"],
  Support: ["Help Center", "Contact Us", "Track Order", "Refund Policy", "Privacy Policy"],
};

export default function Footer() {
  return (
    <footer className="bg-dark-100 text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-primary-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                S
              </div>
              <span className="font-display font-bold text-xl text-white">
                Servico<span className="text-primary-400">.xyz</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-5">
              Bangladesh's leading on-demand home service platform. Professional, verified, and always reliable.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {["📘", "🐦", "📸", "▶️"].map((icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 bg-gray-800 hover:bg-primary-500 rounded-lg flex items-center justify-center text-sm transition-colors"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-semibold text-white mb-4 font-display">{section}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      to="#"
                      className="text-sm hover:text-primary-400 transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* App download */}
        <div className="bg-gray-800/50 rounded-2xl p-6 mb-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-white font-semibold font-display text-lg">Download the Servico App</div>
            <div className="text-sm mt-1">Get exclusive app-only deals. Available on iOS & Android.</div>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white text-xs px-4 py-2.5 rounded-xl transition-colors">
              <span className="text-xl">🍎</span>
              <div className="text-left">
                <div className="text-gray-400" style={{fontSize:"10px"}}>Download on</div>
                <div className="font-semibold">App Store</div>
              </div>
            </button>
            <button className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white text-xs px-4 py-2.5 rounded-xl transition-colors">
              <span className="text-xl">▶️</span>
              <div className="text-left">
                <div className="text-gray-400" style={{fontSize:"10px"}}>Get it on</div>
                <div className="font-semibold">Google Play</div>
              </div>
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div>© 2026 Servico.xyz. All rights reserved.</div>
          <div className="flex gap-4">
            <Link to="#" className="hover:text-primary-400 transition-colors">Terms</Link>
            <Link to="#" className="hover:text-primary-400 transition-colors">Privacy</Link>
            <Link to="#" className="hover:text-primary-400 transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
