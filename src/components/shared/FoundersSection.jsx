import React from "react";
import { motion } from "framer-motion";

export default function FoundersSection({ tylerImage, adamImage, variant = "home" }) {
  const founders = [
    {
      name: "Tyler L. Demyan",
      title: "Co-Founder",
      bio: "Passionate about building bridges between local businesses and school communities. Tyler leads strategic partnerships and business development at AT Sports.",
      image: tylerImage,
    },
    {
      name: "Adam W. Fisher",
      title: "Co-Founder",
      bio: "Dedicated to empowering student athletes through innovative fundraising. Adam handles the tech and design behind AT Sports. He builds the systems that power the platform, and oversees product development. His focus is on using technology and design to help schools raise more funds while giving local businesses a new way to support their community..",
      image: adamImage,
    },
  ];

  return (
    <section className={`section-spacing ${variant === "home" ? "border-t border-white/[0.06]" : ""}`}>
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
              {variant === "home" ? "The Front Office" : "The Founders"}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-white">
            Meet the Founders
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
          {founders.map((founder, i) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group relative premium-card rounded-3xl overflow-hidden hover:scale-[1.02] transition-all duration-700"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={founder.image}
                  alt={founder.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1220] via-[#0D1220]/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-700" />
              </div>

              {/* Info */}
              <div className="p-8 -mt-16 relative z-10">
                <p className="font-mono-label text-[9px] text-velocity-red mb-3 tracking-wider">
                  {founder.title}
                </p>
                <h3 className="text-2xl font-bold mb-4 tracking-tight text-white">{founder.name}</h3>
                <p className="text-white/70 text-base leading-relaxed font-light">
                  {founder.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}