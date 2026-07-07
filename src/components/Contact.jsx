import { useState } from "react";
import Section from "./Section";
import { site } from "../content";
import { IconArrowUpRight } from "./icons.jsx";

const INTENT_OPTIONS = [
  "Partnership or collaboration",
  "Feedback on QueueFree",
  "Investor inquiry",
  "Press or media",
  "Technical question",
  "Other",
];

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    setStatus("sending");
    
    // Fallback ID if env variable is not set
    const formspreeId = import.meta.env.VITE_FORMSPREE_ID || "xgojdzpq";

    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: form.name.value.trim(),
          email: form.email.value.trim(),
          subject: form.subject.value.trim(),
          message: form.message.value.trim(),
        })
      });
      
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        const errData = await res.json().catch(() => ({}));
        console.error("Formspree Error:", errData);
        setStatus(`error: ${errData.error || res.statusText || 'Unknown error'}`);
      }
    } catch (error) {
      console.error("Fetch Exception:", error);
      setStatus(`error: ${error.message || 'Network error'}`);
    }
  }

  return (
    <Section id="contact" className="border-t border-border/50 pt-32 pb-32">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24 items-start">
        
        {/* Left: Elegant Title & Info */}
        <div className="lg:sticky lg:top-32">
          
          <div className="flex items-center gap-3 mb-8">
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-brand">Contact</span>
          </div>

          <h2 className="font-display text-5xl sm:text-6xl tracking-tight text-ink font-bold mb-8 leading-tight">
            Let's build <br className="hidden sm:block" /> something great.
          </h2>

          <p className="text-lg leading-relaxed text-ink/70 mb-12 max-w-md">
            If you're building in healthcare, working on something interesting, or want to discuss what QueueFree is solving — I'm always open for a chat.
          </p>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Email</span>
              <a href={`mailto:${site.email}`} className="text-lg text-ink hover:text-brand transition-colors flex items-center gap-2 group w-fit">
                {site.email}
                <IconArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
              </a>
            </div>
            
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Social</span>
              <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="text-lg text-ink hover:text-brand transition-colors flex items-center gap-2 group w-fit">
                LinkedIn Profile
                <IconArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
              </a>
            </div>
          </div>

        </div>

        {/* Right: Premium Structured Form */}
        <div>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-widest text-ink-muted mb-2.5 ml-1">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  autoComplete="name"
                  disabled={status === "sending"}
                  placeholder="John Doe"
                  className="w-full rounded-2xl border border-white/5 bg-[#0a0a0a] px-5 py-4 text-sm text-ink outline-none transition-all hover:border-white/10 focus:border-brand/50 focus:bg-[#111] disabled:opacity-50 placeholder:text-ink-muted/30"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-widest text-ink-muted mb-2.5 ml-1">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  disabled={status === "sending"}
                  placeholder="john@example.com"
                  className="w-full rounded-2xl border border-white/5 bg-[#0a0a0a] px-5 py-4 text-sm text-ink outline-none transition-all hover:border-white/10 focus:border-brand/50 focus:bg-[#111] disabled:opacity-50 placeholder:text-ink-muted/30"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-widest text-ink-muted mb-2.5 ml-1">
                Subject
              </label>
              <div className="relative">
                <select
                  id="contact-subject"
                  name="subject"
                  disabled={status === "sending"}
                  className="w-full rounded-2xl border border-white/5 bg-[#0a0a0a] px-5 py-4 text-sm text-ink outline-none transition-all hover:border-white/10 focus:border-brand/50 focus:bg-[#111] disabled:opacity-50 appearance-none cursor-pointer"
                >
                  <option value="">What is this regarding?</option>
                  {INTENT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-5 flex items-center">
                  <svg className="h-4 w-4 text-ink-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-widest text-ink-muted mb-2.5 ml-1">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                disabled={status === "sending"}
                placeholder="Tell me about your project..."
                className="w-full resize-none rounded-2xl border border-white/5 bg-[#0a0a0a] px-5 py-4 text-sm text-ink outline-none transition-all hover:border-white/10 focus:border-brand/50 focus:bg-[#111] disabled:opacity-50 placeholder:text-ink-muted/30"
              />
            </div>

            <div className="pt-2 flex items-center justify-between">
              <button
                type="submit"
                disabled={status === "sending" || status === "sent"}
                className="flex items-center gap-2 px-8 py-4 rounded-xl bg-brand text-[#050505] font-bold tracking-wide hover:bg-brand/90 transition-transform active:scale-95 disabled:pointer-events-none disabled:opacity-50 shadow-[0_0_20px_rgba(0,210,200,0.2)]"
              >
                {status === "sending" ? "Sending..." : status === "sent" ? "Message Sent ✓" : "Send Message"}
                {status !== "sending" && status !== "sent" && (
                  <IconArrowUpRight className="w-4 h-4" />
                )}
              </button>

              {status.startsWith("error") && (
                <p className="text-sm text-red-400" role="alert">
                  {status === "error" ? "Error sending message." : status}
                </p>
              )}
            </div>
          </form>
        </div>

      </div>
    </Section>
  );
}
