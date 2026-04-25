// src/components/Navbar/Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { categories, locations, services as allServices } from "../../data/services";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [locationOpen, setLocationOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState("Gulshan");
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [hoveredCat, setHoveredCat] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const searchRef = useRef(null);
  const locationRef = useRef(null);

  const quickSearches = ["AC Servicing", "Home Cleaning", "Salon Care", "Plumbing", "Pest Control"];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchSuggestions([]);
      if (locationRef.current && !locationRef.current.contains(e.target)) setLocationOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/services?q=${encodeURIComponent(search)}`);
      setSearch("");
      setSearchSuggestions([]);
    }
  };

  const handleSearchInput = (val) => {
    setSearch(val);
    if (val.length > 1) {
      const matches = allServices
        .filter(s =>
          s.title.toLowerCase().includes(val.toLowerCase()) ||
          s.subtitle.toLowerCase().includes(val.toLowerCase()) ||
          s.category.toLowerCase().includes(val.toLowerCase())
        )
        .slice(0, 5);
      setSearchSuggestions(matches);
    } else {
      setSearchSuggestions([]);
    }
  };

  const handleLogout = () => { logout(); navigate("/"); };

  const isHome = location.pathname === "/";

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome ? "bg-white shadow-md py-2" : "bg-white/95 backdrop-blur py-2"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 h-14">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0 mr-2">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow">
                S
              </div>
              <span className="font-display font-bold text-lg text-dark-100 hidden sm:block">
                Servico<span className="text-primary-500">.xyz</span>
              </span>
            </Link>

            {/* Location Selector */}
            <div className="relative flex-shrink-0" ref={locationRef}>
              <button
                onClick={() => setLocationOpen(!locationOpen)}
                className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 py-2 text-sm hover:border-primary-400 transition-all bg-white"
              >
                <svg className="w-4 h-4 text-primary-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium text-gray-700 max-w-[80px] truncate">{selectedLocation}</span>
                <svg className={`w-3 h-3 text-gray-400 transition-transform ${locationOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {locationOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl z-50 w-56 max-h-64 overflow-y-auto">
                  <div className="p-2">
                    <p className="text-xs font-semibold text-gray-400 px-2 py-1 uppercase tracking-wider">Select Area</p>
                    {locations.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => { setSelectedLocation(loc); setLocationOpen(false); }}
                        className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-all ${
                          selectedLocation === loc ? "bg-primary-50 text-primary-600 font-semibold" : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Search Bar (desktop) */}
            <div className="hidden md:flex flex-1 max-w-xl relative" ref={searchRef}>
              <form onSubmit={handleSearch} className="w-full flex">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => handleSearchInput(e.target.value)}
                  placeholder="Find your service here e.g. AC, Car, Facial..."
                  className="w-full border border-gray-200 rounded-l-xl px-4 py-2.5 text-sm outline-none focus:border-primary-400 bg-gray-50 focus:bg-white transition-all"
                />
                <button type="submit" className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2.5 rounded-r-xl transition-colors flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </form>
              {/* Search suggestions */}
              {searchSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl z-50">
                  {searchSuggestions.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => { navigate(`/services/${s.id}`); setSearch(""); setSearchSuggestions([]); }}
                      className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 flex items-center gap-3 first:rounded-t-xl last:rounded-b-xl"
                    >
                      <span className="text-lg">{s.icon}</span>
                      <div>
                        <div className="font-medium text-gray-800">{s.title}</div>
                        <div className="text-xs text-gray-400">{s.subtitle}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2 ml-auto flex-shrink-0">
              {/* Sheba Pay button */}
              <Link
                to="/login"
                className="hidden sm:flex items-center gap-1.5 bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all shadow-sm"
              >
                <span>💳</span>
                <span className="hidden lg:block">Sheba Pay</span>
              </Link>

              {/* All Services */}
              <Link
                to="/services"
                className="hidden md:block text-sm font-semibold text-gray-700 hover:text-primary-500 transition-colors px-2 py-2"
              >
                All Services
              </Link>

              {/* Auth */}
              {user ? (
                <div className="flex items-center gap-2">
                  <Link to="/dashboard" className="hidden md:block text-sm font-semibold text-primary-500 hover:text-primary-600 px-2">
                    Dashboard
                  </Link>
                  <button onClick={handleLogout} className="hidden md:block text-sm text-gray-500 hover:text-gray-700 transition-colors">
                    Logout
                  </button>
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold text-sm">
                    {user.name?.[0]?.toUpperCase() || "U"}
                  </div>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="hidden md:block text-sm font-semibold text-gray-700 hover:text-primary-500 transition-colors px-2"
                >
                  Login
                </Link>
              )}

              {/* Cart icon */}
              <button className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-primary-500 transition-colors relative">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </button>

              {/* Hamburger */}
              <button
                className="md:hidden w-9 h-9 flex flex-col justify-center gap-1.5 items-center"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                <span className={`w-5 h-0.5 bg-gray-700 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
                <span className={`w-5 h-0.5 bg-gray-700 transition-all ${menuOpen ? "opacity-0" : ""}`} />
                <span className={`w-5 h-0.5 bg-gray-700 transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
              </button>
            </div>
          </div>

          {/* Category Nav (second row) */}
          <div className="hidden md:flex items-center gap-1 pb-2 overflow-x-auto scrollbar-hide border-t border-gray-100 mt-1 pt-2">
            {categories.slice(0, 8).map((cat) => (
              <Link
                key={cat.id}
                to={`/services?cat=${cat.id}`}
                className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-primary-600 font-medium whitespace-nowrap px-2 py-1 rounded-lg hover:bg-primary-50 transition-all flex-shrink-0"
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
                <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
            <Link to="/services" className="text-xs text-primary-500 font-semibold hover:underline px-2 flex-shrink-0 ml-auto">
              All Services →
            </Link>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden bg-white border-t border-gray-100 transition-all duration-300 overflow-hidden ${menuOpen ? "max-h-screen" : "max-h-0"}`}>
          {/* Mobile search */}
          <div className="px-4 pt-3">
            <form onSubmit={handleSearch} className="flex">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search services..."
                className="flex-1 border border-gray-200 rounded-l-xl px-3 py-2.5 text-sm outline-none bg-gray-50"
              />
              <button type="submit" className="bg-primary-500 text-white px-4 py-2.5 rounded-r-xl">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </form>
          </div>
          <div className="px-4 py-4 flex flex-col gap-1">
            <Link to="/" className="text-gray-700 font-medium px-2 py-2.5 hover:text-primary-500 rounded-lg hover:bg-primary-50 transition-all">🏠 Home</Link>
            <Link to="/services" className="text-gray-700 font-medium px-2 py-2.5 hover:text-primary-500 rounded-lg hover:bg-primary-50 transition-all">🛠️ All Services</Link>
            <Link to="/about" className="text-gray-700 font-medium px-2 py-2.5 hover:text-primary-500 rounded-lg hover:bg-primary-50 transition-all">ℹ️ About</Link>
            <Link to="/contact" className="text-gray-700 font-medium px-2 py-2.5 hover:text-primary-500 rounded-lg hover:bg-primary-50 transition-all">📞 Contact</Link>
            <div className="pt-2 border-t border-gray-100 mt-1 flex flex-col gap-2">
              {user ? (
                <>
                  <Link to="/dashboard" className="btn-primary text-sm py-2.5 text-center rounded-xl">Dashboard</Link>
                  <button onClick={handleLogout} className="text-sm text-gray-600 py-2 text-center">Logout</button>
                </>
              ) : (
                <div className="flex gap-2">
                  <Link to="/login" className="flex-1 btn-outline text-sm py-2.5 text-center rounded-xl">Login</Link>
                  <Link to="/register" className="flex-1 btn-primary text-sm py-2.5 text-center rounded-xl">Sign Up</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
      {/* Spacer for fixed navbar */}
      <div className="h-[100px] md:h-[104px]" />
    </>
  );
}
