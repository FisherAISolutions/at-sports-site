import React from "react";
import { motion } from "framer-motion";

const metrics = [
  { value: "50+", label: "Schools Partnered" },
  { value: "$200K+", label: "Raised for Athletics" },
  { value: "4,000+", label: "Shirts Distributed" },
];

export default function MetricBar() {
  return (
    <section className="border-y border-white/[0.06] bg-gradient-to-b from-[#0A0F1C] to-[#050A18]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="py-12 md:py-16 px-6 text-center group cursor-default"
            >
              <p className="text-4xl md:text-5xl font-extrabold font-['Plus_Jakarta_Sans'] tracking-tight text-white mb-3 group-hover:text-gradient-red transition-all duration-300">
                {m.value}
              </p>
              <p className="font-mono-label text-[10px] text-white/40 tracking-wider">
                {m.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}