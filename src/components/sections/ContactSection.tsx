"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  Mail,
  Phone,
  Send,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { portfolioData } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useCursor } from "@/context/CursorContext";
import { soundEngine } from "@/lib/sound";

export function ContactSection() {
  const { setCursor, resetCursor } = useCursor();
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "fallback" | "error"
  >("idle");
  const [logs, setLogs] = useState<string[]>([
    "$ init contact-daemon --target=youssef-abdelbadea",
    "> status: online · open for full-stack & front-end opportunities",
  ]);

  const copyValue = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      soundEngine.playTick(1320);
      setCopiedField(field);
      setLogs((prev) => [
        ...prev.slice(-4),
        `$ clipboard.copy("${value}") -> OK`,
      ]);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    const accessKey = portfolioData.contact.web3formsAccessKey;
    setStatus("submitting");
    setLogs((prev) => [
      ...prev.slice(-4),
      `$ dispatch --from="${formState.email}" --via="web3forms"`,
    ]);

    // If Web3Forms key is still the placeholder, trigger graceful mailto fallback
    if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
      setStatus("fallback");
      setLogs((prev) => [
        ...prev.slice(-4),
        "> notice: Web3Forms key placeholder detected. Opening mailto fallback...",
      ]);
      const subject = encodeURIComponent(
        `Portfolio Inquiry from ${formState.name}`
      );
      const body = encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
      );
      window.location.href = `mailto:${portfolioData.contact.email}?subject=${subject}&body=${body}`;
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formState.name,
          email: formState.email,
          message: formState.message,
          subject: `New Portfolio Message from ${formState.name}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        soundEngine.playSwitchClick(true);
        setStatus("success");
        setFormState({ name: "", email: "", message: "" });
        setLogs((prev) => [
          ...prev.slice(-4),
          "> 200 OK · Message delivered to Youssef's inbox!",
        ]);
      } else {
        setStatus("error");
        setLogs((prev) => [
          ...prev.slice(-4),
          `> error: ${data.message || "Delivery failed. Please email directly."}`,
        ]);
      }
    } catch {
      setStatus("error");
      setLogs((prev) => [
        ...prev.slice(-4),
        "> network error: Could not reach Web3Forms API.",
      ]);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="font-mono text-xs tracking-[0.24em] text-cyan-700 uppercase dark:text-cyan-400">
            04 // INITIALIZE CONNECTION
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            Let&apos;s build something{" "}
            <span className="text-amber-500 dark:text-amber-400">
              unforgettable.
            </span>
          </h2>
        </motion.div>

        {/* Terminal Window Frame */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[2rem] border border-slate-900/15 bg-slate-950 text-slate-100 shadow-[0_30px_90px_-20px_rgba(6,182,212,0.25)] dark:border-white/15"
        >
          {/* Terminal Title Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-slate-900/90 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/90" />
              <span className="h-3 w-3 rounded-full bg-amber-400/90" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <Terminal className="h-3.5 w-3.5 text-cyan-400" />
              <span>youssef@alexandria:~/contact — bash</span>
            </div>
            <span className="hidden font-mono text-[10px] text-emerald-400 sm:inline">
              SSH // READY
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Side: Terminal Telemetry, Copy Email & Socials */}
            <div className="flex flex-col justify-between gap-8 border-b border-white/10 bg-slate-950/80 p-6 lg:col-span-5 lg:border-r lg:border-b-0 sm:p-8">
              <div>
                <p className="font-mono text-xs leading-relaxed text-slate-400">
                  <span className="text-cyan-400">$ cat</span>{" "}
                  availability.json
                </p>

                <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 font-mono text-xs leading-relaxed">
                  <div className="text-slate-400">{"{"}</div>
                  <div className="pl-4">
                    <span className="text-cyan-300">&quot;name&quot;</span>:{" "}
                    <span className="text-amber-300">
                      &quot;{portfolioData.identity.fullName}&quot;
                    </span>
                    ,
                  </div>
                  <div className="pl-4">
                    <span className="text-cyan-300">&quot;location&quot;</span>:{" "}
                    <span className="text-amber-300">
                      &quot;{portfolioData.identity.location}&quot;
                    </span>
                    ,
                  </div>
                  <div className="pl-4">
                    <span className="text-cyan-300">&quot;roles&quot;</span>:{" "}
                    <span className="text-emerald-300">
                      &quot;Full-Stack / Front-End&quot;
                    </span>
                  </div>
                  <div className="text-slate-400">{"}"}</div>
                </div>

                {/* Instant Copy Email & Phone */}
                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={() =>
                      copyValue(portfolioData.contact.email, "email")
                    }
                    onMouseEnter={() => setCursor("copy", "COPY", "#06b6d4")}
                    onMouseLeave={resetCursor}
                    className="group flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-left transition hover:border-cyan-400/50 hover:bg-cyan-500/10"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                      <span className="truncate font-mono text-xs text-slate-200">
                        {portfolioData.contact.email}
                      </span>
                    </div>
                    <span className="ml-2 flex shrink-0 items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 font-mono text-[10px] text-cyan-300">
                      {copiedField === "email" ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span>COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>COPY</span>
                        </>
                      )}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      copyValue(portfolioData.contact.phone, "phone")
                    }
                    onMouseEnter={() => setCursor("copy", "COPY", "#f59e0b")}
                    onMouseLeave={resetCursor}
                    className="group flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-left transition hover:border-amber-400/50 hover:bg-amber-500/10"
                  >
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                      <span className="font-mono text-xs text-slate-200">
                        {portfolioData.contact.phone}
                      </span>
                    </div>
                    <span className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 font-mono text-[10px] text-amber-300">
                      {copiedField === "phone" ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span>COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>COPY</span>
                        </>
                      )}
                    </span>
                  </button>
                </div>
              </div>

              {/* Animated Social Links */}
              <div>
                <div className="mb-3 font-mono text-[11px] tracking-widest text-slate-500 uppercase">
                  Direct Links
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <MagneticButton
                    variant="secondary"
                    href={portfolioData.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    cursorLabel="GITHUB"
                    className="border-white/15 bg-white/5 px-4 py-2 text-xs text-white hover:border-cyan-400/50"
                  >
                    <GitHubIcon className="h-3.5 w-3.5 text-cyan-400" />
                    <span className="text-slate-100">GitHub</span>
                  </MagneticButton>

                  <MagneticButton
                    variant="secondary"
                    href={portfolioData.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    cursorLabel="IN"
                    className="border-white/15 bg-white/5 px-4 py-2 text-xs text-white hover:border-cyan-400/50"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5 text-sky-400" />
                    <span className="text-slate-100">LinkedIn</span>
                  </MagneticButton>

                  <MagneticButton
                    variant="secondary"
                    href={portfolioData.contact.cvPath}
                    download="Youssef_Abdelbadea.pdf"
                    cursorLabel="CV"
                    className="border-white/15 bg-white/5 px-4 py-2 text-xs text-white hover:border-amber-400/50"
                  >
                    <Download className="h-3.5 w-3.5 text-amber-400" />
                    <span className="text-slate-100">CV</span>
                  </MagneticButton>
                </div>
              </div>
            </div>

            {/* Right Side: Interactive Web3Forms Terminal Form */}
            <div className="flex flex-col justify-between gap-6 p-6 lg:col-span-7 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs text-cyan-400"
                    >
                      --name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Recruiter / Founder"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 font-mono text-sm text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs text-cyan-400"
                    >
                      --email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 font-mono text-sm text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs text-cyan-400"
                  >
                    --payload
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Tell me about the role, project, or idea..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 font-mono text-sm text-white placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <MagneticButton
                    type="submit"
                    variant="primary"
                    disabled={status === "submitting"}
                    cursorLabel="SEND"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {status === "submitting"
                        ? "Transmitting..."
                        : "./execute-send"}
                    </span>
                  </MagneticButton>

                  <span className="font-mono text-[11px] text-slate-500">
                    Powered by Web3Forms
                  </span>
                </div>
              </form>

              {/* Terminal Output Console */}
              <div className="rounded-2xl border border-white/10 bg-black/60 p-4 font-mono text-xs">
                <div className="mb-2 flex items-center justify-between text-[10px] tracking-widest text-slate-500 uppercase">
                  <span>stdout</span>
                  <span className="text-emerald-400">● live</span>
                </div>
                <div className="space-y-1 text-slate-300">
                  {logs.map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.includes("200 OK")
                          ? "text-emerald-400"
                          : line.includes("error")
                            ? "text-rose-400"
                            : line.includes("notice")
                              ? "text-amber-300"
                              : "text-slate-300"
                      }
                    >
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
