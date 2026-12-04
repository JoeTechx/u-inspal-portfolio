"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Loader2, Mail, MessageCircle, X } from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";

interface FormFeedback {
  type: "success" | "fallback" | "error";
  text: string;
  mailtoHref?: string;
  whatsappHref?: string;
}

const ALERT_TIMEOUT_MS = 30_000;

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => {
      setFeedback(null);
    }, ALERT_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [feedback]);

  const buildDirectLinks = (
    senderName: string,
    senderEmail: string,
    subj: string,
    msg: string
  ) => {
    const finalSubject = subj.trim() || `Portfolio Inquiry from ${senderName.trim()}`;
    const bodyText = `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${msg.trim()}`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(bodyText)}`;
    const whatsappHref = `https://wa.me/2348118276455?text=${encodeURIComponent(
      `Hi Joseph, I'm ${senderName.trim()} (${senderEmail.trim()}).\nSubject: ${finalSubject}\n\n${msg.trim()}`
    )}`;
    return { mailtoHref, whatsappHref };
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      const errText = "Please complete your name, email address, and message.";
      toast.error(errText);
      setFeedback({ type: "error", text: errText });
      return;
    }

    const directLinks = buildDirectLinks(name, email, subject, message);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        delivered?: boolean;
        savedLocally?: boolean;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        const errText =
          data.error || "Unable to send message right now. Try email or WhatsApp below.";
        toast.error(errText);
        setFeedback({ type: "error", text: errText, ...directLinks });
        return;
      }

      if (data.delivered) {
        const okText = `Message sent directly to ${PROFILE.email}. I'll get back to you soon!`;
        toast.success("Message sent!", {
          description: `Delivered to ${PROFILE.email}.`,
        });
        setFeedback({ type: "success", text: okText });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        const fallbackText =
          "Your inquiry was saved! Since an email server key isn't configured in .env.local yet, you can also send it immediately via Email App or WhatsApp below:";
        toast.info("Inquiry saved locally", {
          description: "Use Email App or WhatsApp below for immediate delivery.",
        });
        setFeedback({ type: "fallback", text: fallbackText, ...directLinks });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      }
    } catch {
      const netErr = "Network error sending message. Use Email App or WhatsApp below.";
      toast.error(netErr);
      setFeedback({ type: "error", text: netErr, ...directLinks });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success("Email copied to clipboard", { description: PROFILE.email });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      toast.error("Could not copy email");
    }
  };

  const directChannels = [
    {
      label: "Phone",
      value: PROFILE.phone,
      href: PROFILE.phoneHref,
      external: false,
    },
    {
      label: "WhatsApp",
      value: "Chat on WhatsApp (+234-8118276455)",
      href: "https://wa.me/2348118276455",
      external: true,
    },
    {
      label: "Email",
      value: PROFILE.email,
      href: PROFILE.emailHref,
      external: false,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/oyinloye-joseph-b79820239",
      href: PROFILE.linkedin,
      external: true,
    },
    {
      label: "GitHub",
      value: "github.com/JoeTechx",
      href: PROFILE.github,
      external: true,
    },
    {
      label: "Creative Media",
      value: "Video Editing Portfolio",
      href: PROFILE.creativeMediaUrl,
      external: true,
    },
  ];

  return (
    <section id="contact" className="relative overflow-x-clip py-14 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column (sticky while form fills on desktop) */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <Reveal from="down" distance={24}>
              <div className="mb-2 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-neutral-400 sm:mb-3 sm:text-xs sm:tracking-[0.25em]">
                05 // Direct Channel
              </div>
            </Reveal>
            <h2 className="font-heading text-2xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl">
              <Reveal from="left" distance={65} className="block">
                Let&apos;s Work
              </Reveal>
              <Reveal
                from="right"
                delay={0.1}
                distance={65}
                className="block bg-gradient-to-r from-white via-neutral-300 to-neutral-500 bg-clip-text text-transparent"
              >
                Together.
              </Reveal>
            </h2>
            <Reveal from="left" delay={0.16} distance={32}>
              <div className="mt-3 h-[2px] w-12 bg-white sm:mt-4 sm:w-14" />
            </Reveal>

            <Reveal from="up" delay={0.2} distance={32}>
              <p className="mt-5 max-w-md text-[13px] font-light leading-relaxed text-neutral-300 sm:mt-7 sm:text-base">
                Have a product, interactive 3D experience, or full-stack build in mind?
                Let&apos;s discuss your goals and bring it to life.
              </p>
            </Reveal>

            <Reveal from="zoom" delay={0.26} amount={0.3}>
              <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-6 sm:gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/70 px-3.5 py-1.5 font-mono-tech text-[11px] text-neutral-200 backdrop-blur-md transition-colors hover:border-white hover:text-white sm:px-4 sm:py-2 sm:text-xs"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-white" />
                      Copied {PROFILE.email}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy {PROFILE.email}
                    </>
                  )}
                </button>

                <a
                  href="https://wa.me/2348118276455"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/70 px-3.5 py-1.5 font-mono-tech text-[11px] text-neutral-200 backdrop-blur-md transition-colors hover:border-white hover:bg-white hover:text-black sm:px-4 sm:py-2 sm:text-xs"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </Reveal>

            <div className="mt-7 divide-y divide-white/10 border-y border-white/10 sm:mt-10">
              {directChannels.map((item, idx) => (
                <Reveal
                  key={item.label}
                  from="left"
                  delay={0.04 * idx}
                  distance={32}
                  amount={0.3}
                >
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between py-3 transition-colors sm:py-4"
                  >
                    <div className="min-w-0 pr-3">
                      <span className="block font-mono-tech text-[9.5px] uppercase tracking-[0.2em] text-neutral-500 sm:text-[10px]">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block truncate text-xs font-normal text-neutral-200 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white sm:text-base">
                        {item.value}
                      </span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-neutral-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white sm:h-4 sm:w-4" />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right column: 3D Tilt Inquiry Form */}
          <div className="lg:col-span-6">
            <Reveal from="right" delay={0.14} distance={60} amount={0.2}>
              <TiltCard maxTilt={4}>
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-white/15 bg-black/85 p-5 backdrop-blur-xl shadow-[0_0_60px_rgba(255,255,255,0.04)] sm:p-7 md:p-10"
                >
                  <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-neutral-400">
                      Send an Inquiry
                    </span>
                    <Mail className="h-4 w-4 text-neutral-400" />
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-neutral-400"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        required
                        disabled={submitting}
                        className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-sm font-light text-white placeholder:text-neutral-600 focus:border-white focus:outline-none disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-neutral-400"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        required
                        disabled={submitting}
                        className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-sm font-light text-white placeholder:text-neutral-600 focus:border-white focus:outline-none disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-neutral-400"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Project Inquiry"
                        disabled={submitting}
                        className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-sm font-light text-white placeholder:text-neutral-600 focus:border-white focus:outline-none disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-neutral-400"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about your project, timeline, and goals…"
                        required
                        disabled={submitting}
                        className="mt-2 w-full resize-none border-b border-white/20 bg-transparent py-3 text-sm font-light text-white placeholder:text-neutral-600 focus:border-white focus:outline-none disabled:opacity-60"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="group inline-flex items-center gap-2.5 rounded-full border border-white bg-white px-7 py-3.5 font-heading text-xs font-semibold uppercase tracking-widest text-black transition-all duration-300 hover:bg-transparent hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </>
                        )}
                      </button>
                    </div>

                    <AnimatePresence>
                      {feedback && (
                        <motion.div
                          key={feedback.text}
                          role="status"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.25 }}
                          className={`relative rounded-lg border p-4 pr-10 text-xs leading-relaxed ${
                            feedback.type === "error"
                              ? "border-white/30 bg-white/5 text-neutral-200"
                              : "border-white/25 bg-white/[0.06] text-white"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setFeedback(null)}
                            aria-label="Dismiss status message"
                            className="absolute right-3 top-3 text-neutral-400 transition-colors hover:text-white"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>

                          <p>{feedback.text}</p>
                          {(feedback.mailtoHref || feedback.whatsappHref) && (
                            <div className="mt-3 flex flex-wrap gap-3">
                              {feedback.mailtoHref && (
                                <a
                                  href={feedback.mailtoHref}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-white bg-white px-3.5 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-wider text-black transition-colors hover:bg-transparent hover:text-white"
                                >
                                  Open Email App
                                  <ArrowUpRight className="h-3 w-3" />
                                </a>
                              )}
                              {feedback.whatsappHref && (
                                <a
                                  href={feedback.whatsappHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 px-3.5 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                                >
                                  Send on WhatsApp
                                  <ArrowUpRight className="h-3 w-3" />
                                </a>
                              )}
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </form>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
