// src/components/ui/Footer/Footer.jsx
import { Link } from "react-router-dom";

const otherPages = ["Blog", "Help", "Terms of Use", "Privacy Policy", "Refund & Return Policy", "Sitemap"];
const company = ["eMessenger", "eBusiness", "eDelivery", "eBondhu"];
const services = ["AC Repair Services", "Appliance Repair", "Cleaning Solution", "Beauty & Wellness", "Shifting", "Health & Care", "Pest Control", "Painting & Renovation"];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">

          {/* Brand / Contact */}
          <div className="col-span-2 md:col-span-1 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-primary-500 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow">S</div>
              <span className="font-display font-bold text-lg text-white">
                Servico<span className="text-primary-400">.xyz</span>
              </span>
            </Link>
            <div className="space-y-2 text-sm mb-5">
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 text-primary-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                <a href="tel:16516" className="hover:text-white transition-colors">16516</a>
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 text-primary-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                <a href="mailto:info@servico.xyz" className="hover:text-white transition-colors">info@servico.xyz</a>
              </p>
            </div>
            <div className="text-xs space-y-1.5 text-gray-500 mb-5">
              <p className="font-semibold text-gray-400">Corporate Address</p>
              <p>M&S Tower, Plot: 2, Road: 11,</p>
              <p>Block: H, Banani, Dhaka</p>
            </div>
            <div className="text-xs text-gray-500">
              <p className="font-semibold text-gray-400 mb-1">TRADE LICENSE NO</p>
              <p>TRAD/DNCC/098472022</p>
            </div>
          </div>

          {/* Other Pages */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Other Pages</h4>
            <ul className="space-y-2.5">
              {otherPages.map((item) => (
                <li key={item}>
                  <Link to="#" className="text-sm hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5">
              {company.map((item) => (
                <li key={item}>
                  <Link to="#" className="text-sm hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="hidden lg:block">
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5">
              {services.map((item) => (
                <li key={item}>
                  <Link to="/services" className="text-sm hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Download App */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Download Our App</h4>
            <p className="text-xs text-gray-500 mb-4 leading-relaxed">
              Tackle your to-do list wherever you are with our mobile app & make your life easy.
            </p>
            <div className="flex flex-col gap-2.5 mb-5">
              <a href="#" className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white text-xs px-3 py-2.5 rounded-lg transition-colors">
                <span className="text-lg">▶️</span>
                <div>
                  <div className="text-gray-400 text-xs">Get it on</div>
                  <div className="font-semibold text-sm">Google Play</div>
                </div>
              </a>
              <a href="#" className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white text-xs px-3 py-2.5 rounded-lg transition-colors">
                <span className="text-lg">🍎</span>
                <div>
                  <div className="text-gray-400 text-xs">Download on</div>
                  <div className="font-semibold text-sm">App Store</div>
                </div>
              </a>
            </div>
            {/* Social links */}
            <div>
              <p className="text-xs text-gray-500 mb-2">Follow us</p>
              <div className="flex gap-2">
                {[
                  { icon: "f", label: "Facebook" },
                  { icon: "in", label: "LinkedIn" },
                  { icon: "ig", label: "Instagram" },
                ].map((s) => (
                  <a key={s.label} href="#" title={s.label} className="w-8 h-8 bg-gray-800 hover:bg-primary-500 rounded-lg flex items-center justify-center text-xs font-bold text-gray-300 hover:text-white transition-all">
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <div>© {new Date().getFullYear()} Servico Platform Limited | All Rights Reserved</div>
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
