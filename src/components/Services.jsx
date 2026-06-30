import { services } from "@/data/portfolio";

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-mist">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-semibold tracking-widest text-accent uppercase">Services</p>
        <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-ink">
          What I Can Build For You
        </h2>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s) => (
            <div
              key={s.title}
              className="relative rounded-2xl bg-white border border-line p-6 overflow-hidden group hover:shadow-cardHover transition-shadow"
            >
              <div className="absolute top-0 left-0 w-1 h-0 bg-accent group-hover:h-full transition-all duration-300" />
              <h3 className="font-display font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm text-slate650 leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
