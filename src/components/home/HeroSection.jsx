import React from "react";
import { motion } from "framer-motion";

export default function HeroSection({ stadiumImage, shirtFrontImage }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background stadium image */}
      <div className="absolute inset-90">
        <img
          src={stadiumImage}
          alt="Stadium at dusk"
          className="w-full h-full object-cover opacity-99"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#050A18]/70 via-[#0A0F1E]/85 to-[#050A18]/95" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top right, rgba(255,30,30,0.05), transparent, rgba(59,130,246,0.05))' }} />
      </div>

      {/* Outlined background text */}
      <div className="absolute inset-100 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <motion.span
          initial={{ opacity: 90, scale: 7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-[12vw] md:text-[15vw] lg:text-[14vw] font-extrabold font-['Plus_Jakarta_Sans'] tracking-tighter whitespace-nowrap"
          style={{
            WebkitTextStroke: "2px rgba(255,30,30,0.08)",
            WebkitTextFillColor: "transparent",
          }}
        >
          
        </motion.span>
      </div>

      {/* Enhanced grid decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-0 left-1/4 w-px h-full" style={{ background: 'linear-gradient(to bottom, transparent, rgba(255,30,30,0.1), transparent)' }} />
        <div className="absolute top-0 left-1/2 w-px h-full" style={{ background: 'linear-gradient(to bottom, transparent, rgba(96,165,250,0.08), transparent)' }} />
        <div className="absolute top-0 left-3/4 w-px h-full" style={{ background: 'linear-gradient(to bottom, transparent, rgba(255,30,30,0.1), transparent)' }} />
        <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-40 pb-24 md:pt-48 md:pb-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-24 items-center">
          {/* Left: Text */}
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-3 mb-8 px-4 py-2 rounded-full"
              style={{ 
                background: 'linear-gradient(to right, rgba(255,30,30,0.1), rgba(37,99,235,0.1), rgba(255,30,30,0.1))',
                border: '1px solid rgba(255,30,30,0.2)'
              }}
            >
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#FF1E1E' }} />
              <span className="font-mono-label text-[10px] tracking-wider" style={{ color: '#FF1E1E' }}>
                Community Athletics Platform
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[0.98] mb-8 tracking-tight text-white"
            >
              Supporting Local
              <br />
              School{" "}
              <span className="text-gradient-red">Athletics</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-xl text-white/70 leading-relaxed mb-12 font-light"
            >
              Connecting local businesses with school athletic programs through
              sponsorship-powered fundraising that benefits&nbsp;everyone.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="mailto:info@atsports.com?subject=Sponsor Inquiry"
                className="group relative px-8 py-4 text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/40 hover:-translate-y-1 hover:scale-105"
                style={{ background: 'linear-gradient(to right, #FF1E1E, #dc2626, #FF1E1E)' }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Become a Sponsor
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
              <a
                href="mailto:info@atsports.com?subject=School Partnership Inquiry"
                className="group relative px-8 py-4 border-2 border-blue-500/30 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 text-white font-semibold rounded-xl hover:bg-blue-600/20 hover:border-blue-400/50 transition-all duration-300 hover:-translate-y-1 hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Partner Your School
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            </motion.div>
          </div>

          {/* Right: Shirt mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Enhanced glow effect */}
              <div className="absolute -inset-20 rounded-full blur-3xl animate-pulse" style={{ background: 'radial-gradient(circle, rgba(255,30,30,0.2), rgba(37,99,235,0.1), transparent)' }} />
              <div className="absolute -inset-16 rounded-full blur-2xl" style={{ background: 'radial-gradient(circle, rgba(255,30,30,0.15), transparent)' }} />
              
              <div className="relative premium-card rounded-3xl p-8 lg:p-10 border-2 shadow-2xl" style={{ borderColor: 'rgba(255,30,30,0.2)', boxShadow: '0 25px 50px -12px rgba(255,30,30,0.1)' }}>
                <div className="absolute inset-0 rounded-3xl" style={{ background: 'linear-gradient(to bottom right, rgba(255,30,30,0.05), transparent, rgba(37,99,235,0.05))' }} />
                <img
                  src={shirtFrontImage}
                  alt="Athletic t-shirt with mascot logo on front"
                  className="relative w-full max-w-md drop-shadow-2xl"
                />
              </div>

              {/* Enhanced callout lines */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1, duration: 0.6 }}
                className="hidden xl:block absolute top-[28%] -right-32"
              >
                <div className="flex items-center gap-3">
                  <div className="w-20 h-px" style={{ background: 'linear-gradient(to right, #FF1E1E, rgba(249,115,22,0.6), transparent)' }} />
                  <div className="bg-gradient-to-br from-[#0D1220]/95 to-[#1A1F2E]/90 backdrop-blur-md rounded-lg px-3 py-1.5 shadow-lg" style={{ border: '1px solid rgba(255,30,30,0.3)', boxShadow: '0 10px 15px -3px rgba(255,30,30,0.1)' }}>
                    <span className="font-mono-label text-[9px] block" style={{ color: '#FF1E1E' }}>Feature</span>
                    <span className="text-xs text-white font-medium">Team Mascot</span>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3, duration: 0.6 }}
                className="hidden xl:block absolute bottom-[32%] -right-36"
              >
                <div className="flex items-center gap-3">
                  <div className="w-24 h-px bg-gradient-to-r from-blue-500 via-indigo-500/60 to-transparent" />
                  <div className="bg-gradient-to-br from-[#0D1220]/95 to-[#1A1F2E]/90 backdrop-blur-md border border-blue-500/30 rounded-lg px-3 py-1.5 shadow-lg shadow-blue-500/10">
                    <span className="font-mono-label text-[9px] text-blue-400 block">Quality</span>
                    <span className="text-xs text-white font-medium">Premium Fabric</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#050A18] via-[#050A18]/80 to-transparent" />
    </section>
  );
}