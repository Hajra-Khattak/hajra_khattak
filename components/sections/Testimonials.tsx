"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import {
  FiMail, FiMapPin, FiArrowRight, FiCheckCircle, FiAlertCircle, FiCode, FiHeart,
} from "react-icons/fi";
import { FaGithub, FaLinkedinIn, FaYoutube } from "react-icons/fa6";

const EMAIL = "hajra.khattak.dev@gmail.com";
const LOCATION = "Pakistan";

const socials = [
  { icon: FaGithub, href: "https://github.com/yourusername", label: "GitHub" },
  { icon: FaLinkedinIn, href: "https://linkedin.com/in/yourusername", label: "LinkedIn" },
  { icon: FaYoutube, href: "https://youtube.com/@yourusername", label: "YouTube" },
  { icon: FiMail, href: `mailto:${EMAIL}`, label: "Email" },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

// Illustration that quietly disappears if the file is missing
function ContactImage() {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <Image
      src="/images/contact.webp"
      alt="Hajra Khattak illustration"
      fill
      sizes="(max-width: 768px) 300px, 360px"
      onError={() => setFailed(true)}
      className="object-contain object-bottom drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"
    />
  );
}

// Abstract animated visual: orbit rings, glowing core, floating glass chips
function Visual() {
  const chips = [
    { icon: FiCode, cls: "left-[6%] top-[12%]", delay: 0 },
    { icon: FiMail, cls: "right-[6%] top-[20%]", delay: 1 },
    { icon: FiHeart, cls: "left-[12%] bottom-[16%]", delay: 2 },
  ];

  return (
    <div className="relative mt-8 min-h-[280px] flex-1">
      {/* Glowing core */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-brand/50 to-brand-dark/20 blur-2xl"
      />

      {/* Orbit rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="relative aspect-square h-[92%] shrink-0 rounded-full border border-dashed border-brand/30"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-brand shadow-[0_0_15px_#2ee67f]" />
          <span className="absolute -bottom-1 left-1/4 h-2 w-2 rounded-full bg-brand-light shadow-[0_0_12px_#9dffc4]" />
        </motion.div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="relative aspect-square h-[64%] shrink-0 rounded-full border border-brand/25"
        >
          <span className="absolute -right-1 top-1/3 h-2.5 w-2.5 rounded-full bg-brand shadow-[0_0_14px_#2ee67f]" />
        </motion.div>
      </div>

      {/* Illustration (gently floating) */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-x-10 bottom-0 top-4"
      >
        <ContactImage />
      </motion.div>

      {/* Floating glass chips */}
      {chips.map(({ icon: Icon, cls, delay }, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -14, 0], rotate: [-6, 6, -6] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay }}
          className={`absolute ${cls} flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-xl text-brand shadow-[0_15px_35px_rgba(0,0,0,0.4)] backdrop-blur-xl`}
        >
          <Icon />
        </motion.div>
      ))}

      {/* Sparkles */}
      {[
        { cls: "right-[22%] top-[6%]", d: 0 },
        { cls: "left-[28%] bottom-[8%]", d: 1.2 },
        { cls: "right-[10%] bottom-[22%]", d: 2.2 },
      ].map((s, i) => (
        <motion.span
          key={i}
          animate={{ scale: [1, 1.6, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, delay: s.d }}
          className={`absolute ${s.cls} text-lg text-brand drop-shadow-[0_0_10px_#2ee67f]`}
        >
          ✦
        </motion.span>
      ))}
    </div>
  );
}

function Form() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const data = Object.fromEntries(new FormData(formEl));
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      formEl.reset();
    } catch {
      setStatus("error");
    }
  }

  const field =
    "w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-brand/60 focus:bg-white/[0.08] focus:shadow-[0_0_20px_rgba(46,230,127,0.2)]";

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="name" type="text" required maxLength={80} placeholder="Your Name" className={field} />
        <input name="email" type="email" required maxLength={120} placeholder="Your Email" className={field} />
      </div>
      <textarea
        name="message"
        required
        maxLength={2000}
        rows={7}
        placeholder="Your Message"
        className={`${field} resize-none`}
      />

      <motion.button
        type="submit"
        disabled={status === "sending"}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-brand-light to-brand px-6 py-4 text-sm font-bold text-black shadow-[0_10px_35px_-8px_rgba(46,230,127,0.8),inset_0_2px_0_rgba(255,255,255,0.5)] disabled:opacity-70"
      >
        {status === "sending" ? "Sending..." : <>Send Message <FiArrowRight /></>}
      </motion.button>

      <AnimatePresence mode="wait">
        {status === "success" && (
          <motion.p
            key="ok"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-center gap-2 text-sm text-brand"
          >
            <FiCheckCircle /> Thanks! Your message has been sent.
          </motion.p>
        )}
        {status === "error" && (
          <motion.p
            key="err"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-center gap-2 text-sm text-red-400"
          >
            <FiAlertCircle /> Something went wrong. Please try again or email me directly.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-6 py-20">
      {/* Section background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 h-[460px] w-[460px] rounded-full bg-brand/10 blur-[130px]" />
        <div className="absolute -right-32 bottom-0 h-[480px] w-[480px] rounded-full bg-brand-dark/30 blur-[140px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-stretch gap-6 lg:grid-cols-2">
        {/* LEFT: info + animated visual */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative flex flex-col overflow-hidden rounded-[2rem] border border-brand/20 bg-white/[0.03] p-8 shadow-[0_0_60px_-20px_rgba(46,230,127,0.3)] backdrop-blur-xl sm:p-10"
        >
          {/* Subtle grid inside the panel */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(#2ee67f 1px, transparent 1px), linear-gradient(90deg, #2ee67f 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
            }}
          />

          <div className="relative">
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-2 text-sm font-medium backdrop-blur"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand/20 text-brand">
                <FiMail className="text-xs" />
              </span>
              Get In Touch
            </motion.div>

            <motion.h2 variants={fadeUp} className="mt-5 text-3xl font-extrabold sm:text-4xl">
              Let&rsquo;s Work{" "}
              <span className="bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">
                Together!
              </span>
            </motion.h2>

            <motion.p variants={fadeUp} className="mt-4 max-w-md leading-relaxed text-zinc-300">
              Have a project in mind or just want to say hi? I&apos;d love to hear
              from you.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href={`mailto:${EMAIL}`} className="group flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-b from-brand/30 to-brand-dark/40 text-lg text-brand-light ring-1 ring-brand/30 transition group-hover:shadow-[0_0_20px_rgba(46,230,127,0.5)]">
                  <FiMail />
                </span>
                <span className="break-all text-sm text-zinc-100">{EMAIL}</span>
              </a>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-b from-brand/30 to-brand-dark/40 text-lg text-brand-light ring-1 ring-brand/30">
                  <FiMapPin />
                </span>
                <span className="text-sm text-zinc-100">{LOCATION}</span>
              </div>
            </motion.div>

            <motion.ul variants={fadeUp} className="mt-5 flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <li key={label}>
                  <motion.a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ y: -6, scale: 1.1 }}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lg text-zinc-200 transition-colors hover:border-brand/60 hover:text-brand hover:shadow-[0_0_20px_rgba(46,230,127,0.4)]"
                  >
                    <Icon />
                  </motion.a>
                </li>
              ))}
            </motion.ul>
          </div>

          <Visual />
        </motion.div>

        {/* RIGHT: form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative flex flex-col justify-center rounded-[2rem] border border-brand/20 bg-white/[0.03] p-8 shadow-[0_0_60px_-20px_rgba(46,230,127,0.3)] backdrop-blur-xl sm:p-10"
        >
          {/* Floating envelope decoration */}
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [12, 20, 12] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -right-3 -top-4 hidden h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-b from-brand to-brand-dark text-3xl text-black shadow-[0_0_30px_rgba(46,230,127,0.6)] sm:flex"
          >
            <FiMail />
          </motion.div>

          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-b from-brand to-brand-dark text-2xl text-black shadow-[0_0_25px_rgba(46,230,127,0.5)]">
              <FiMail />
            </span>
            <div>
              <h3 className="text-2xl font-extrabold sm:text-3xl">Send a Message</h3>
              <p className="text-sm text-zinc-400">I&rsquo;ll get back to you as soon as I can.</p>
            </div>
          </div>

          <Form />
        </motion.div>
      </div>
    </section>
  );
}