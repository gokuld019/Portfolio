import { profile, skills } from "@/data/portfolio";

export default function Footer() {
  const stack = ["React.js", "Next.js", "Node.js", "Express.js", "MySQL", "MongoDB"];

  return (
    <footer className="bg-ink text-white/70 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-6">
        <div>
          <p className="font-display text-lg font-bold text-white">{profile.name}</p>
          <p className="text-sm mt-1">{profile.role} — {profile.location}</p>
        </div>
        <div className="flex flex-wrap gap-2 md:justify-end items-start">
          {stack.map((s) => (
            <span key={s} className="text-xs rounded-full border border-white/15 px-3 py-1.5">
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/10 text-xs text-white/40">
        &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
      </div>
    </footer>
  );
}
