"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { FiMail, FiMapPin, FiArrowRight } from "react-icons/fi";
import { FaGithub, FaLinkedinIn, FaYoutube, FaHeart, FaRegHeart } from "react-icons/fa6";

const EMAIL = "hajrakhattak45@gmail.com";
const LOCATION = "Pakistan";

const socials = [
  { icon: FaGithub, href: "https://github.com/Hajra-Khattak", label: "GitHub" },
  { icon: FaLinkedinIn, href: "https://www.linkedin.com/in/hajrakhattak/", label: "LinkedIn" },
  // { icon: FaYoutube, href: "https://youtube.com/@yourusername", label: "YouTube" },
  { icon: FiMail, href: `mailto:${EMAIL}`, label: "Email" },
];

const textContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const infoContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const slideIn: Variants = {
  hidden: { opacity: 0, x: 30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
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
      sizes="(max-width: 768px) 320px, 380px"
      onError={() => setFailed(true)}
      className="object-contain object-bottom drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"
    />
  );
}

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-6 py-20">
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[130px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-brand/30 bg-white/[0.03] shadow-[0_0_80px_-20px_rgba(46,230,127,0.35)] backdrop-blur-xl"
      >
        <div className="grid items-center gap-8 px-8 pt-10 lg:grid-cols-[1fr_380px_1fr] lg:gap-4 lg:px-12 lg:py-0">
          {/* LEFT: text */}
          <motion.div
            variants={textContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:py-12"
          >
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

            <motion.p variants={fadeUp} className="mt-4 max-w-sm leading-relaxed text-zinc-300">
              Have a project in mind or just want to say hi? I&apos;d love to hear
              from you.
            </motion.p>

            <motion.a
              variants={fadeUp}
              href={`mailto:${EMAIL}`}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-brand-light to-brand px-7 py-3.5 text-sm font-bold text-black shadow-[0_10px_35px_-8px_rgba(46,230,127,0.8),inset_0_2px_0_rgba(255,255,255,0.5)]"
            >
              Contact Me <FiArrowRight />
            </motion.a>
          </motion.div>

          {/* MIDDLE: illustration */}
          <div className="relative mx-auto h-[300px] w-full max-w-[340px] self-end sm:h-[340px] lg:h-[330px] lg:max-w-none">
            {/* Pulsing glow + cloud shapes behind */}
            <motion.div
              animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-x-4 bottom-0 h-[75%] rounded-full bg-gradient-to-t from-brand/50 to-brand-dark/10 blur-2xl"
            />
            <div className="absolute -left-2 bottom-0 h-24 w-28 rounded-t-[60%] bg-brand/20 blur-[2px]" />
            <div className="absolute -right-2 bottom-0 h-28 w-28 rounded-t-[60%] bg-brand-dark/50 blur-[2px]" />

            {/* Illustration (gently floating) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <ContactImage />
            </motion.div>

            {/* Floating hearts */}
            <motion.span
              animate={{ y: [0, -14, 0], rotate: [-8, 8, -8] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-6 top-8 text-3xl text-brand drop-shadow-[0_0_12px_#2ee67f]"
            >
              <FaHeart />
            </motion.span>
            <motion.span
              animate={{ y: [0, -12, 0], rotate: [8, -8, 8] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute right-6 top-16 text-3xl text-brand-light drop-shadow-[0_0_10px_#9dffc4]"
            >
              <FaRegHeart />
            </motion.span>
            <motion.span
              animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute left-2 top-1/2 text-lg text-brand"
            >
              ✦
            </motion.span>
          </div>

          {/* RIGHT: contact info */}
          <motion.div
            variants={infoContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-5 pb-10 lg:py-12"
          >
            <motion.a
              variants={slideIn}
              href={`mailto:${EMAIL}`}
              whileHover={{ x: 6 }}
              className="flex items-center gap-4"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-brand/30 to-brand-dark/40 text-xl text-brand-light ring-1 ring-brand/30">
                <FiMail />
              </span>
              <span className="break-all text-sm text-zinc-100 sm:text-base">{EMAIL}</span>
            </motion.a>

            <motion.div variants={slideIn} className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-brand/30 to-brand-dark/40 text-xl text-brand-light ring-1 ring-brand/30">
                <FiMapPin />
              </span>
              <span className="text-sm text-zinc-100 sm:text-base">{LOCATION}</span>
            </motion.div>

            <motion.div variants={slideIn} className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -6, scale: 1.1 }}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lg text-zinc-200 transition-colors hover:border-brand/60 hover:text-brand hover:shadow-[0_0_20px_rgba(46,230,127,0.4)]"
                >
                  <Icon />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}