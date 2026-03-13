import React from "react";
import { motion } from "framer-motion";

export default function MissionSection() {
  return (
    <section className="section-spacing relative overflow-hidden">
      {/* Large background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span
          className="text-[11vw] md:text-[13vw] font-extrabold font-['Plus_Jakarta_Sans'] tracking-tighter whitespace-nowrap leading-none"
          style={{
            WebkitTextStroke: "1px rgba(255,255,255,0.015)",
            WebkitTextFillColor: "transparent",
          }}
        >
          COMMUNITY
        </span>
      </div>

      {/* Subtle glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-radial from-velocity-red/[0.03] to-transparent rounded-full blur-3xl pointer-events-none" />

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
              Our Mission
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-10 tracking-tight text-white">
            Strengthening Communities
            <br />
            <span className="text-white/80">Through Athletics</span>
          </h2>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto font-light">
            Our mission is to strengthen communities by connecting local
            businesses with school athletic programs. Through
            sponsorship-powered fundraising, we help schools generate funding
            while giving businesses meaningful local&nbsp;exposure.
          </p>
        </motion.div>
      </div>
    </section>
  );
}