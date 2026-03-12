import React from "react";
import { motion } from "framer-motion";

export default function HeroSection({ stadiumImage, shirtFrontImage }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background stadium image */}
      <div className="absolute inset-0">
        <img
          src={stadiumImage}
          alt="Stadium at dusk"
          className="w-full h-full object-cover opacity-[0.15]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050A18]/80 via-[#050A18]/90 to-[#050A18]" />
      </div>

      {/* Outlined background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <motion.span
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-[12vw] md:text-[15vw] lg:text-[14vw] font-extrabold font-['Plus_Jakarta_Sans'] tracking-tighter whitespace-nowrap"
          style={{
            WebkitTextStroke: "1px rgba(255,255,255,0.025)",
            WebkitTextFillColor: "transparent",
          }}
        >
          AT SPORTS
        </motion.span>
      </div>

      {/* Subtle grid decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-0 left-1/3 w-px h-full bg-gradient-to-b from-transparent via-white/[0.04] to-transparent" />
        <div className="absolute top-0 left-2/3 w-px h-full bg-gradient-to-b from-transparent via-white/[0.04] to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-40 pb-24 md:pt-48 md:pb-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-24 items-center">
          {/* Left: Text */}
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 mb-8"
            >
              <div className="h-px w-8 bg-velocity-red" />
              <span className="font-mono-label text-[10px] text-velocity-red tracking-wider">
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
                className="group relative px-8 py-4 bg-velocity-red text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/30 hover:-translate-y-0.5"
              >
                <span className="relative z-10">Become a Sponsor</span>
                <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
              <a
                href="mailto:info@atsports.com?subject=School Partnership Inquiry"
                className="group px-8 py-4 border-2 border-white/10 text-white font-semibold rounded-xl hover:bg-white/[0.03] hover:border-white/20 transition-all duration-300 hover:-translate-y-0.5"
              >
                Partner Your School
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
              <div className="absolute -inset-16 bg-gradient-radial from-velocity-red/10 via-velocity-red/5 to-transparent rounded-full blur-3xl" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl" />
              
              <div className="relative premium-card rounded-3xl p-8 lg:p-10">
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
                  <div className="w-20 h-px bg-gradient-to-r from-velocity-red/60 to-transparent" />
                  <div className="bg-[#0D1220]/90 backdrop-blur-sm border border-white/10 rounded-lg px-3 py-1.5">
                    <span className="font-mono-label text-[9px] text-white/50 block">Feature</span>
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
                  <div className="w-24 h-px bg-gradient-to-r from-velocity-red/60 to-transparent" />
                  <div className="bg-[#0D1220]/90 backdrop-blur-sm border border-white/10 rounded-lg px-3 py-1.5">
                    <span className="font-mono-label text-[9px] text-white/50 block">Quality</span>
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