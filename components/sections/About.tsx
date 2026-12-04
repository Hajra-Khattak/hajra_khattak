"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useInView, type Variants } from "framer-motion";
import { FiUser, FiArrowRight, FiCode, FiHeart } from "react-icons/fi";
import { FaGraduationCap, FaCrown } from "react-icons/fa6";

const stats = [
  { icon: FaGraduationCap, value: 1, suffix: "+", label: "Years Learning" },
  { icon: FiCode, value: 10, suffix: "+", label: "Projects Built" },
  { icon: FiHeart, value: 100, suffix: "%", label: "Dedication" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const textContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14 } },
};

// Number that counts up when it scrolls into view
function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-background px-6 py-20"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-brand/10 blur-[120px]" />
        <div className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-brand-dark/30 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[380px_1fr_300px]">
        {/* LEFT: blob + illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto h-[340px] w-[340px] sm:h-[400px] sm:w-[400px] lg:h-[380px] lg:w-[380px]"
        >
          {/* Morphing green blob */}
          <motion.div
            animate={{
              borderRadius: [
                "60% 40% 55% 45% / 50% 60% 40% 50%",
                "42% 58% 45% 55% / 58% 42% 58% 42%",
                "60% 40% 55% 45% / 50% 60% 40% 50%",
              ],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-4 bg-gradient-to-br from-brand/70 via-brand-dark/60 to-[#052e1a]/80 shadow-[0_0_80px_rgba(46,230,127,0.4)]"
          />

          {/* Thin outline blob, rotating slowly */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-[55%_45%_50%_50%/50%_55%_45%_50%] border border-brand/40"
          />

          {/* Illustration (floating) */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -inset-x-2 -bottom-2 -top-6"
          >
            <Image
              src="/images/about.webp"
              alt="Hajra Khattak illustration"
              fill
              sizes="(max-width: 768px) 340px, 400px"
              className="object-contain object-bottom drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"
            />
          </motion.div>

          {/* Crown */}
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [-12, -6, -12] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-2 top-0 text-3xl text-brand-light drop-shadow-[0_0_12px_rgba(157,255,196,0.8)]"
          >
            <FaCrown />
          </motion.div>

          {/* Sparkle */}
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute bottom-10 right-0 text-2xl text-brand drop-shadow-[0_0_10px_#2ee67f]"
          >
            ✦
          </motion.div>
        </motion.div>

        {/* MIDDLE: text */}
        <motion.div
          variants={textContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-2 text-sm font-medium text-white backdrop-blur"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand/20 text-brand">
              <FiUser className="text-xs" />
            </span>
            About Me
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl"
          >
            Turning Ideas into
            <br />
            Powerful Web Experiences{" "}
            <span className="inline-block text-brand">♥</span>
          </motion.h2>

          <motion.p variants={fadeUp} className="mt-5 max-w-lg leading-relaxed text-zinc-300">
            I&apos;m Hajra Khattak, a passionate Software Developer with a strong
            interest in React, Next.js and modern web technologies. I enjoy
            learning new skills, building creative projects, and continuously
            improving myself.
          </motion.p>

          <motion.a
            variants={fadeUp}
            href="#about"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-light to-brand px-7 py-3.5 text-sm font-bold text-black shadow-[0_10px_35px_-8px_rgba(46,230,127,0.8)]"
          >
            Know More About Me <FiArrowRight />
          </motion.a>
        </motion.div>

        {/* RIGHT: stats card */}
        <div className="relative">
          {/* Dashed curved arrow (desktop only) */}
          <svg
            className="pointer-events-none absolute -left-28 -top-6 hidden h-20 w-28 lg:block"
            viewBox="0 0 120 80"
            fill="none"
          >
            <motion.path
              d="M2 10 C 50 -5, 95 15, 108 62"
              stroke="#2ee67f"
              strokeWidth="2"
              strokeDasharray="6 6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.6 }}
            />
            <motion.path
              d="M98 52 L108 64 L112 48"
              stroke="#2ee67f"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.9 }}
            />
          </svg>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-3xl border border-brand/25 bg-[#ffffff]/70 p-6 shadow-[0_20px_60px_-20px_rgba(46,230,127,0.4)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]"
          >
            <ul className="space-y-6">
              {stats.map(({ icon: Icon, value, suffix, label }) => (
                <motion.li
                  key={label}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-4"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-brand/30 to-brand-dark/40 text-2xl text-brand-light ring-1 ring-brand/30">
                    <Icon />
                  </span>
                  <div>
                    <p className="text-3xl font-bold leading-none">
                      <CountUp to={value} suffix={suffix} />
                    </p>
                    <p className="mt-1 text-sm text-zinc-300">{label}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}