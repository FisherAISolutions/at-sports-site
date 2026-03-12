import React from "react";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="section-spacing relative overflow-hidden border-t border-white/[0.06]">
      {/* Enhanced background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-gradient-radial from-velocity-red/[0.06] via-velocity-red/[0.02] to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 mb-8">
            <div className="h-px w-8 bg-velocity-red" />
            <span className="font-mono-label text-[10px] text-velocity-red tracking-wider">
              Get Involved
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[0.96] mb-10 tracking-tight text-velocity-red">
            Support Local
            <br />
            <span className="text-gradient-red">Athletics</span>
          </h2>
          <p className="text-xl md:text-2xl text-black/90 max-w-2xl mx-auto mb-14 leading-relaxed font-light">
            Join the growing network of businesses and schools building stronger
            communities through athletic&nbsp;sponsorship.
          </p>
          <div className="flex flex-wrap justify-center gap-5">
            <a
              href="mailto:info@atsports.com?subject=Sponsor Inquiry"
              className="group relative px-10 py-5 bg-velocity-red text-black font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/30 hover:-translate-y-1 text-base"
            >
              <span className="relative z-10">Become a Sponsor</span>
              <div className="absolute inset-0 bg-gradient-to-r from-black-600 to-black-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
            <a
              href="mailto:info@atsports.com?subject=School Partnership Inquiry"
              className="group px-10 py-5 border-2 border-white/10 text-black font-semibold rounded-xl hover:bg-velocity-red/[0.03] hover:border-white/20 transition-all duration-300 hover:-translate-y-1 text-base"
            >
              Partner Your School
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}