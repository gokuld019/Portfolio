"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects, projectCategories } from "@/data/portfolio";

export default function Projects() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-semibold tracking-widest text-accent uppercase">Projects</p>
        <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-ink">
          Platforms & Products Built
        </h2>

        <div className="mt-8 flex flex-wrap gap-2">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`text-sm px-4 py-2 rounded-full border transition-colors ${
                active === cat
                  ? "bg-ink text-white border-ink"
                  : "bg-white text-slate650 border-line hover:border-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <motion.div
              key={p.name}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="group rounded-2xl border border-line bg-white overflow-hidden shadow-card hover:shadow-cardHover transition-shadow"
            >
              <div className="h-40 bg-gradient-to-br from-mist to-line flex items-center justify-center">
                <span className="text-slate650 text-xs">Screenshot Placeholder</span>
              </div>
              <div className="p-5">
                <span className="text-xs font-medium text-accent">{p.category}</span>
                <h3 className="mt-1 font-display font-semibold text-ink">{p.name}</h3>
                <p className="mt-2 text-sm text-slate650 leading-relaxed">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] rounded-full bg-mist px-2.5 py-1 text-slate650"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
