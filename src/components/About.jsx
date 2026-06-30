import { profile } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-mist">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs font-semibold tracking-widest text-accent uppercase">About</p>
        <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-ink">
          Full Stack developer
        </h2>
        <p className="mt-6 text-lg text-slate650 leading-relaxed">{profile.summary}</p>
        <p className="mt-4 text-lg text-slate650 leading-relaxed">{profile.summaryExtra}</p>
      </div>
    </section>
  );
}
