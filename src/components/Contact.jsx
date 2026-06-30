"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (validate()) {
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
        <div>
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">Contact</p>
          <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-ink">
            Let&apos;s build something
          </h2>
          <p className="mt-4 text-slate650 leading-relaxed">
            Open to full-time roles and freelance projects involving React.js, Next.js, and
            Node.js development.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 text-sm text-ink hover:text-accent"
            >
              <Mail size={18} /> {profile.email}
            </a>
            <a
              href={`tel:${profile.phone}`}
              className="flex items-center gap-3 text-sm text-ink hover:text-accent"
            >
              <Phone size={18} /> {profile.phone}
            </a>
            <div className="flex items-center gap-3 text-sm text-ink">
              <MapPin size={18} /> {profile.location}
            </div>
            <div className="flex gap-4 pt-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-line flex items-center justify-center hover:border-ink"
              >
                <Github size={18} />
              </a>
              <a
                href={profile.linkedin}
                className="w-10 h-10 rounded-full border border-line flex items-center justify-center hover:border-ink"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <input
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-line px-4 py-3 text-sm outline-none focus:border-accent"
            />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>
          <div>
            <input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-line px-4 py-3 text-sm outline-none focus:border-accent"
            />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </div>
          <div>
            <textarea
              placeholder="Your Message"
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-xl border border-line px-4 py-3 text-sm outline-none focus:border-accent resize-none"
            />
            {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-ink text-white py-3 text-sm font-medium hover:bg-accent transition-colors"
          >
            Send Message
          </button>
          {sent && (
            <p className="text-sm text-emerald-600">
              Thanks! Your message has been validated and is ready to send (connect this form to
              an email service to deliver it).
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
