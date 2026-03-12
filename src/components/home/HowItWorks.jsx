import React from "react";
import { motion } from "framer-motion";
import { Megaphone, Shirt, Trophy } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: Megaphone,
    title: "Businesses Sponsor",
    desc: "Local businesses purchase advertising space on athletic shirts, gaining meaningful community exposure.",
  },
  {
    num: "02",
    icon: Shirt,
    title: "We Produce & Donate",
    desc: "AT Sports produces the shirts and donates them directly to school athletic departments.",
  },
  {
    num: "03",
    icon: Trophy,
    title: "Schools Fundraise",
    desc: "Schools sell the shirts to raise money for their sports programs — no cost to them.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section-spacing border-y border-white/[0.06] bg-gradient-to-b from-[#050A18] via-[#0A0F1C] to-[#050A18]">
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
              The Playbook
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-white">
            How AT Sports Works
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group relative premium-card rounded-2xl p-8 lg:p-10 hover:scale-[1.02] transition-all duration-500"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-velocity-red/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />

              <div className="relative">
                <p className="font-mono-label text-3xl text-white/[0.07] mb-8 tracking-tight">
                  {step.num}
                </p>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/[0.06] flex items-center justify-center mb-8 group-hover:border-velocity-red/30 group-hover:shadow-lg group-hover:shadow-velocity-red/10 transition-all duration-500">
                  <step.icon className="w-7 h-7 text-velocity-red" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight text-white">{step.title}</h3>
                <p className="text-white/70 text-base leading-relaxed font-light">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}