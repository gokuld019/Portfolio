import { experience, education } from "@/data/portfolio";
import { Briefcase, GraduationCap } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-mist">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs font-semibold tracking-widest text-accent uppercase">Experience</p>
        <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-ink">
          Career Timeline
        </h2>

        <div className="mt-12 relative pl-8 border-l border-line space-y-12">
          {experience.map((job) => (
            <div key={job.company} className="relative">
              <span className="absolute -left-[2.32rem] top-1 w-4 h-4 rounded-full bg-accent border-4 border-mist" />
              <div className="flex items-center gap-2 text-xs font-medium text-accent">
                <Briefcase size={14} /> {job.period}
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-ink">{job.company}</h3>
              <p className="text-sm font-medium text-slate650">{job.role}</p>
              <ul className="mt-3 space-y-2">
                {job.points.map((p) => (
                  <li key={p} className="text-sm text-slate650 leading-relaxed flex gap-2">
                    <span className="text-accent mt-1.5">&bull;</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="relative">
            <span className="absolute -left-[2.32rem] top-1 w-4 h-4 rounded-full bg-ink border-4 border-mist" />
            <div className="flex items-center gap-2 text-xs font-medium text-ink">
              <GraduationCap size={14} /> {education.period}
            </div>
            <h3 className="mt-1 font-display text-xl font-bold text-ink">{education.degree}</h3>
            <p className="text-sm text-slate650">{education.school}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
