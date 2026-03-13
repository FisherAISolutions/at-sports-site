import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", page: "Home" },
  { label: "About", page: "About" },
];

export default function Layout({ children, currentPageName }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPageName]);

  return (
    <div className="min-h-screen text-white" style={{ backgroundColor: '#050A18' }}>
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#050A18]/98 backdrop-blur-2xl border-b border-black/[0.08] shadow-lg shadow-black/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-24">
            {/* Logo */}
            <Link
              to={createPageUrl("Home")}
              className="flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white text-lg font-['Plus_Jakarta_Sans'] tracking-tight group-hover:scale-105 transition-transform" style={{ backgroundColor: '#070707' }} />
              <span className="text-xl font-extrabold tracking-tight font-['Plus_Jakarta_Sans']">
                AT SPORTS
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.page}
                  to={createPageUrl(link.page)}
                  className={`text-sm font-semibold transition-all duration-300 relative ${
                    currentPageName === link.page
                      ? "text-white"
                      : "text-white/50 hover:text-white"
                  }`}
                >
                  {link.label}
                  {currentPageName === link.page && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5" style={{ backgroundColor: '#FF1E1E' }} />
                  )}
                </Link>
              ))}

              {/* Sponsor Inquiry */}
              <a
                href="mailto:info@atsports.com?subject=Sponsor Inquiry"
                target="_blank"
                rel="noreferrer"
                className="ml-6 px-6 py-3 text-white text-sm font-semibold rounded-xl hover:bg-red-600 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/25 hover:-translate-y-0.5"
                style={{ backgroundColor: '#FF1E1E' }}
              >
                Sponsor Inquiry
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-white/70 hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#050A18]/98 backdrop-blur-xl border-t border-white/5 overflow-hidden"
            >
              <div className="px-6 py-6 space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.page}
                    to={createPageUrl(link.page)}
                    className={`block text-lg font-medium py-2 ${
                      currentPageName === link.page ? "text-white" : "text-white/50"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Mobile Sponsor Inquiry */}
                <a
                  href="mailto:info@atsports.com?subject=Sponsor Inquiry"
                  target="_blank"
                  rel="noreferrer"
                  className="block mt-4 px-5 py-3 text-white text-center text-sm font-semibold rounded-lg"
                  style={{ backgroundColor: '#FF1E1E' }}
                >
                  Sponsor Inquiry
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Page Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] bg-gradient-to-b from-[#050A18] to-[#030509]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-sm" style={{ backgroundColor: '#FF1E1E' }} />
                <span className="text-lg font-extrabold tracking-tight font-['Plus_Jakarta_Sans']">
                  AT SPORTS
                </span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                Connecting local businesses with school athletic programs through sponsorship-powered fundraising.
              </p>
            </div>
            <div>
              <p className="font-mono-label text-xs mb-4" style={{ color: '#FF1E1E' }}>
                Navigation
              </p>
              <div className="space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.page}
                    to={createPageUrl(link.page)}
                    className="block text-sm text-white/40 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="font-mono-label text-xs mb-4" style={{ color: '#FF1E1E' }}>
                Contact
              </p>
              <a
                href="mailto:info@atsports.com"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white/40 hover:text-white transition-colors"
              >
                info@atsports.com
              </a>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/20">
              © {new Date().getFullYear()} AT Sports. All rights reserved.
            </p>
            <p className="text-xs text-white/20 font-mono-label">
              Built for Communities
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}