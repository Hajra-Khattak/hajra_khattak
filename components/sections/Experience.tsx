"use client";

import { motion, type Variants } from "framer-motion";
import { FiBriefcase, FiArrowRight } from "react-icons/fi";

const experiences = [
  {
    period: "2025 – Present",
    role: "MERN Developer Intern",
    company: "BiafoTech Private Limited",
    description:
      "Worked on BZU Digitalization project, developed modules like QEC, Academic & Public Relations.",
  },
  {
    period: "2024 – 2025",
    role: "FYP – One Click Dessert Provider",
    company: "Virtual University",
    description: "Built a Laravel e-commerce platform with full features.",
  },
  {
    period: "2022 – 2024",
    role: "WordPress Designer",
    company: "Freelance & International Clients",
    description:
      "Customized themes, built websites and delivered creative solutions.",
  },
  {
    period: "2023 – 2024",
    role: "Shopify VA",
    company: "Fiverr",
    description: "Managed stores, product listings and customer support.",
  },
];

const textContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const listContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.25, delayChildren: 0.3 } },
};

const row: Variants = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// fake code lines for the laptop screen: [indent, width %, color]
const codeLines: [number, number, string][] = [
  [0, 40, "bg-brand"],
  [1, 62, "bg-white/60"],
  [1, 48, "bg-brand-light"],
  [2, 70, "bg-white/40"],
  [2, 35, "bg-brand"],
  [1, 55, "bg-white/60"],
  [0, 28, "bg-brand-light"],
  [1, 66, "bg-white/40"],
  [2, 44, "bg-brand"],
  [0, 22, "bg-white/60"],
];

function Laptop() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9 }}
      className="relative mx-auto h-[300px] w-full max-w-[360px]"
      style={{ perspective: 1000 }}
    >
      {/* Glowing orbit rings */}
      <motion.div
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-1/2 h-[200px] w-[120%] -translate-x-1/2 -translate-y-1/2 -rotate-[14deg] rounded-[50%] border border-brand/50 shadow-[0_0_30px_rgba(46,230,127,0.3)]"
      />
      <motion.div
        animate={{ opacity: [1, 0.4, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-1/2 h-[240px] w-[135%] -translate-x-1/2 -translate-y-1/2 -rotate-[14deg] rounded-[50%] border border-dashed border-brand/25"
      />

      {/* Laptop */}
      <motion.div
        animate={{ y: [0, -12, 0], rotateY: [-22, -14, -22] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d", rotateX: 8 }}
        className="absolute inset-x-4 top-8"
      >
        {/* Screen */}
        <div className="rounded-xl border border-zinc-500/60 bg-gradient-to-b from-zinc-700 to-zinc-900 p-2 shadow-[0_0_50px_rgba(46,230,127,0.25)]">
          <div className="space-y-2 rounded-md bg-[#04120b] p-4">
            {codeLines.map(([indent, width, color], i) => (
              <motion.div
                key={i}
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + i * 0.12, duration: 0.5 }}
                style={{
                  marginLeft: indent * 14,
                  width: `${width}%`,
                  transformOrigin: "left",
                }}
                className={`h-1.5 rounded-full ${color}`}
              />
            ))}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="ml-3 inline-block h-3 w-1.5 bg-brand"
            />
          </div>
        </div>
        {/* Base */}
        <div className="mx-auto -mt-px h-3 w-[108%] -translate-x-[4%] rounded-b-2xl bg-gradient-to-b from-zinc-400 to-zinc-600 shadow-[0_20px_40px_rgba(0,0,0,0.6)]" />
      </motion.div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden px-6 py-20">
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-brand/10 blur-[120px]" />
        <div className="absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-brand-dark/30 blur-[130px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[280px_1fr_340px]">
        {/* LEFT: heading */}
        <motion.div
          variants={textContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-2 text-sm font-medium backdrop-blur"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand/20 text-brand">
              <FiBriefcase className="text-xs" />
            </span>
            My Journey
          </motion.div>

          <motion.h2 variants={fadeUp} className="mt-5 text-4xl font-extrabold leading-tight">
            Professional
            <br />
            <span className="bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">
              Experience
            </span>
          </motion.h2>

          <motion.p variants={fadeUp} className="mt-4 max-w-xs leading-relaxed text-zinc-300">
            A journey of learning, building and growing.
          </motion.p>

          <motion.a
            variants={fadeUp}
            href="/resume.pdf"
            target="_blank"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand/50 bg-brand/5 px-6 py-3 text-sm font-semibold backdrop-blur hover:bg-brand/15"
          >
            View My Resume <FiArrowRight className="text-brand" />
          </motion.a>
        </motion.div>

        {/* MIDDLE: timeline */}
        <div className="relative">
          {/* Vertical glowing line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            style={{ transformOrigin: "top" }}
            className="absolute bottom-3 left-[7px] top-3 w-0.5 bg-gradient-to-b from-brand/0 via-brand to-brand/0 shadow-[0_0_12px_#2ee67f]"
          />

          <motion.ul
            variants={listContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-8"
          >
            {experiences.map((exp, i) => (
              <motion.li
                key={exp.role}
                variants={row}
                whileHover={{ x: 6 }}
                className="relative grid gap-1 pl-9 md:grid-cols-[130px_1fr] md:gap-x-6 xl:grid-cols-[130px_1fr_1fr]"
              >
                {/* Dot */}
                <span className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center">
                  {i === 0 && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                  )}
                  <span className="relative h-3.5 w-3.5 rounded-full bg-brand shadow-[0_0_14px_#2ee67f]" />
                </span>

                <p className="text-sm text-zinc-400 md:pt-1">{exp.period}</p>

                <div>
                  <h3 className="font-semibold text-white">{exp.role}</h3>
                  <p className="text-sm text-zinc-400">{exp.company}</p>
                </div>

                <p className="text-sm leading-relaxed text-zinc-400 md:col-start-2 xl:col-start-3 xl:pt-0.5">
                  {exp.description}
                </p>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* RIGHT: laptop */}
        <Laptop />
      </div>
    </section>
  );
}