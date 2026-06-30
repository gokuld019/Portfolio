"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { profile, stats } from "@/data/portfolio";

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative pt-36 pb-24 px-6 overflow-hidden bg-dot-pattern">
      {/* ambient gradient orbs */}
      <div className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-40 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.2fr_0.8fr] gap-12 items-center relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-xs font-medium text-slate650 shadow-card">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Available for new opportunities
          </span>

          <h1 className="mt-6 font-display text-5xl md:text-6xl font-bold tracking-tight text-ink text-balance">
            {profile.name}
          </h1>
          <p className="mt-2 text-xl md:text-2xl font-medium text-accent">{profile.role}</p>

          <p className="mt-6 text-lg text-slate650 max-w-xl leading-relaxed">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-6 py-3 text-sm font-medium hover:bg-accent transition-colors"
            >
              View Projects <ArrowRight size={16} />
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-sm font-medium text-ink hover:border-ink transition-colors"
            >
              Download Resume <Download size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-ink hover:text-accent transition-colors"
            >
              Contact Me <Mail size={16} />
            </a>
          </div>

          {/* <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl font-bold text-ink">{s.value}</p>
                <p className="text-xs text-slate650 mt-1">{s.label}</p>
              </div>
            ))}
          </div> */}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative mx-auto"
        >
          <div className="relative w-72 md:w-[22rem] aspect-[4/5] rounded-3xl shadow-cardHover overflow-hidden bg-white border border-line">
            {!imgError ? (
              // Drop your photo at /public/Gokul.jpeg — this will swap in automatically.
              // Falls back to initials if the file doesn't exist yet.
              <img
                src="/Gokul.jpeg"
                alt={profile.name}
                onError={() => setImgError(true)}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center">
                <span className="text-white text-6xl font-display font-black">
                  {profile.initials}
                </span>
              </div>
            )}
          </div>
          <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-card border border-line px-4 py-3">
            <p className="text-xs text-slate650">Based in</p>
            <p className="text-sm font-semibold text-ink">Chennai, India</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}