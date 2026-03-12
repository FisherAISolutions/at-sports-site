import React, { useState } from "react";
import { motion } from "framer-motion";

export default function ShirtAnatomy({ shirtFrontImage, shirtBackImage }) {
  const [showBack, setShowBack] = useState(false);

  return (
    <section className="section-spacing relative overflow-hidden">
      {/* Enhanced spotlight */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-radial from-white/[0.03] via-white/[0.01] to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20 md:mb-24"
        >
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="h-px w-8 bg-velocity-red" />
            <span className="font-mono-label text-[10px] text-velocity-red tracking-wider">
              The Anatomy of a Partnership
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight text-black">
            One Shirt.{" "}
            <span className="text-black/60">Three Winners.</span>
          </h2>
          <p className="text-black/70 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed">
            Every shirt features the school's mascot on the front 12"x12" 3 color design, and local
            sponsor logos on the back — creating value for everyone&nbsp;involved.
          </p>
        </motion.div>

        <div className="flex flex-col items-center">
          {/* Toggle */}
          <div className="inline-flex items-center gap-1 p-1.5 bg-white/[0.03] border border-white/[0.06] rounded-xl mb-12">
            <button
              onClick={() => setShowBack(false)}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
                !showBack
                  ? "bg-velocity-red text-black shadow-lg shadow-red-500/20"
                  : "text-black/70 hover:text-black"
              }`}
            >
              Front View
            </button>
            <button
              onClick={() => setShowBack(true)}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
                showBack
                  ? "bg-velocity-red text-black shadow-lg shadow-red-500/20"
                  : "text-black/70 hover:text-black"
              }`}
            >
              Back View
            </button>
          </div>

          {/* Shirt Display */}
          <motion.div
            className="relative max-w-lg w-full"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute -inset-16 bg-gradient-radial from-velocity-red/[0.08] via-velocity-red/[0.02] to-transparent rounded-full blur-3xl" />

            <div className="relative premium-card rounded-3xl p-10 overflow-hidden">
              <motion.img
                key={showBack ? "back" : "front"}
                src={showBack ? shirtBackImage : shirtFrontImage}
                alt={showBack ? "Shirt back with sponsor logos" : "Shirt front with mascot"}
                className="w-full drop-shadow-2xl"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            {/* Hotspot annotations */}
            {!showBack ? (
              <div className="hidden md:block absolute top-1/3 -right-36">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-velocity-red animate-pulse" />
                  <div className="w-20 h-px bg-black/10" />
                  <div>
                    <p className="font-mono-label text-[10px] text-velocity-red">
                      Front
                    </p>
                    <p className="text-xs text-black/70">School Mascot Logo</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="hidden md:block absolute top-1/3 -right-40">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-velocity-red animate-pulse" />
                  <div className="w-20 h-px bg-white/10" />
                  <div>
                    <p className="font-mono-label text-[10px] text-velocity-red">
                      Back
                    </p>
                    <p className="text-xs text-black/70">
                      Sponsor Logo Placements
                    </p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-16 text-center text-black/70 max-w-2xl text-lg font-light leading-relaxed"
          >
            Local businesses sponsor athletic shirts that are donated to schools
            and sold to raise money for sports programs.
          </motion.p>
        </div>
      </div>
    </section>
  );
}