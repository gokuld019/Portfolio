"use client";

import { useEffect, useRef, useState } from "react";

const counters = [
  { value: 10, suffix: "+", label: "Business Platforms" },
  { value: 2, suffix: "+", label: "Years Experience" },
  { value: 100, suffix: "%", label: "Client-Focused Delivery" },
  { value: 5, suffix: "+", label: "Tech Stacks Mastered" },
];

function Counter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1200;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            setCount(Math.floor(progress * value));
            if (progress < 1) requestAnimationFrame(tick);
            else setCount(value);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="py-20 px-6 bg-ink">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {counters.map((c) => (
          <div key={c.label}>
            <p className="font-display text-4xl font-bold text-white">
              <Counter value={c.value} suffix={c.suffix} />
            </p>
            <p className="mt-2 text-sm text-white/60">{c.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
