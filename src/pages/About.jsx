import React from "react";
import { motion } from "framer-motion";
import FoundersSection from "../components/shared/FoundersSection";

// ✅ Local images
import TylerImg from '../assets/images/tyler.jpg';
import AdamImg from '../assets/images/adam.jpg';

const IMAGES = {
  tyler: TylerImg,
  adam: AdamImg,
};

const timeline = [
  {
    label: "The Problem",
    text: "School athletic programs are chronically underfunded, forcing coaches and parents to scramble for donations every season.",
  },
  {
    label: "The Insight",
    text: "Local businesses want to support their community but need tangible advertising value in return — not just a logo on a banner nobody sees.",
  },
  {
    label: "The Solution",
    text: "AT Sports bridges the gap. We turn athletic t-shirts into walking billboards that fund school sports programs while giving sponsors high-visibility exposure.",
  },
];

const wins = [
  {
    title: "For Businesses",
    desc: "Affordable, high-impact advertising directly within your local community. Your brand on hundreds of shirts worn by students, families, and fans.",
  },
  {
    title: "For Schools",
    desc: "Fully funded athletic apparel with zero upfront cost. Sell the shirts and keep the profits to fund equipment, travel, and more.",
  },
  {
    title: "For Communities",
    desc: "A stronger connection between local businesses and the schools they serve, building pride and investment in the next generation.",
  },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="pt-40 pb-24 md:pt-52 md:pb-32 relative overflow-hidden bg-[#050A18]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-px h-full bg-black-200/20" />
          <div className="absolute top-0 left-3/4 w-px h-full bg-black-200/20" />
        </div>

        <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="inline-flex items-center gap-2 mb-8"
          >
            <div className="h-px w-8 bg-velocity-red" />
            <span className="font-mono-label text-[10px] text-white tracking-wider">
              About AT Sports
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[0.96] mb-8 tracking-tight text-white-900"
          >
            Why We <span className="text-gradient-white">Exist</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="text-xl md:text-2xl text-white-800 max-w-3xl mx-auto leading-relaxed font-light"
          >
            AT Sports was created to solve a simple problem: school athletic programs need funding, and local businesses need effective, community-focused advertising. We connect both.
          </motion.p>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-spacing border-t border-gray-200/10 bg-gradient-to-b from-[#050A18] to-[#0A0F1C]">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="h-px w-8 bg-velocity-red" />
              <span className="font-mono-label text-[10px] text-velocity-red tracking-wider">
                Our Story
              </span>
            </div>
          </motion.div>

          <div className="relative">
            <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-velocity-red/40 via-white/10 to-velocity-red/40" />
            <div className="space-y-16">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  className="relative pl-14 md:pl-20"
                >
                  <div className="absolute left-2.5 md:left-4.5 top-1 w-3 h-3 rounded-full bg-velocity-red border-4 border-[#0A0F1C] shadow-lg shadow-velocity-red/30" />
                  <p className="font-mono-label text-[10px] text-velocity-red mb-3 tracking-wider">{item.label}</p>
                  <p className="text-gray-200 text-lg leading-relaxed font-light">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Win-Win-Win */}
      <section className="section-spacing border-t border-gray-200/10 bg-gradient-to-b from-[#0A0F1C] to-[#050A18]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20 md:mb-24"
          >
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="h-px w-8 bg-velocity-red" />
              <span className="font-mono-label text-[10px] text-velocity-red tracking-wider">
                The Win-Win-Win
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-white">
              Everyone Benefits
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {wins.map((win, i) => (
              <motion.div
                key={win.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className="group premium-card rounded-2xl p-10 hover:scale-[1.02] transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-velocity-red/20 to-velocity-red/5 flex items-center justify-center mb-8 group-hover:shadow-lg group-hover:shadow-velocity-red/20 transition-all duration-500">
                  <span className="font-mono-label text-base text-velocity-red font-bold">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight text-white">{win.title}</h3>
                <p className="text-white/70 text-base leading-relaxed font-light">{win.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <FoundersSection tylerImage={IMAGES.tyler} adamImage={IMAGES.adam} variant="about" />

      {/* CTA */}
      <section className="section-spacing border-t border-gray-200/10 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-radial from-velocity-red/[0.06] via-velocity-red/[0.02] to-transparent rounded-full blur-3xl" />
        </div>
        <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-8 tracking-tight text-white">
              Ready to Make a <span className="text-gradient-red">Difference</span>?
            </h2>
            <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
              Whether you're a business looking for community exposure or a school in need of athletic funding, we'd love to connect.
            </p>
            <div className="flex flex-wrap justify-center gap-5">
              {/* Sponsor */}
              <a
                href="mailto:info@atsports.com?subject=Sponsor Inquiry"
                target="_blank"
                rel="noreferrer"
                className="group relative px-10 py-5 bg-velocity-red text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/30 hover:-translate-y-1 text-base"
              >
                <span className="relative z-10">Become a Sponsor</span>
                <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>

              {/* School Partnership */}
              <a
                href="mailto:info@atsports.com?subject=School Partnership Inquiry"
                target="_blank"
                rel="noreferrer"
                className="group px-10 py-5 border-2 border-white/10 text-white font-semibold rounded-xl hover:bg-white/[0.03] hover:border-white/20 transition-all duration-300 hover:-translate-y-1 text-base"
              >
                Partner Your School
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}