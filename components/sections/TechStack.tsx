"use client";

import { motion, type Variants } from "framer-motion";
import type { IconType } from "react-icons";
import { FiLayers, FiArrowRight, FiCode } from "react-icons/fi";
import {
  SiReact, SiNextdotjs, SiTailwindcss, SiNodedotjs, SiExpress,
  SiFirebase, SiMysql, SiPostgresql, SiGithub, SiVercel,
} from "react-icons/si";

type Tech = { name: string; icon: IconType; color: string };

const techs: Tech[] = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Node.js", icon: SiNodedotjs, color: "#6CC24A" },
  { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  { name: "MySQL", icon: SiMysql, color: "#4FA3C7" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#6B8FE8" },
  { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
  { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
];

const textContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const gridContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
};

const tile: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function TechStack() {
  return (
    <section id="skills" className="relative overflow-hidden px-6 py-20">
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-0 h-[360px] w-[360px] rounded-full bg-brand/10 blur-[110px]" />
        <div className="absolute -right-24 bottom-0 h-[360px] w-[360px] rounded-full bg-brand-dark/30 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[240px_340px_1fr]">
        {/* LEFT: floating 3D code cube */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto h-56 w-56"
          style={{ perspective: 800 }}
        >
          {/* Orbit rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="h-24 w-[130%] -rotate-[18deg] rounded-[50%] border border-brand/30"
            />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="h-32 w-[110%] -rotate-[18deg] rounded-[50%] border border-dashed border-brand/20"
            />
          </div>

          {/* Cube */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ rotateY: [-18, 18, -18], rotateX: [10, -6, 10], y: [0, -12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformStyle: "preserve-3d" }}
              className="flex h-32 w-32 items-center justify-center rounded-3xl border border-brand/40 bg-gradient-to-br from-brand/40 to-brand-dark/70 shadow-[0_0_60px_rgba(46,230,127,0.45),inset_0_2px_0_rgba(255,255,255,0.25)] backdrop-blur"
            >
              <FiCode className="text-6xl text-brand-light drop-shadow-[0_0_14px_#2ee67f]" />
            </motion.div>
          </div>

          {/* Sparkles */}
          {[
            { cls: "left-0 top-6", d: 0 },
            { cls: "right-2 top-0", d: 1 },
            { cls: "right-0 bottom-8", d: 2 },
          ].map((s, i) => (
            <motion.span
              key={i}
              animate={{ scale: [1, 1.6, 1], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 3, repeat: Infinity, delay: s.d }}
              className={`absolute ${s.cls} text-xl text-brand drop-shadow-[0_0_10px_#2ee67f]`}
            >
              ✦
            </motion.span>
          ))}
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
              <FiLayers className="text-xs" />
            </span>
            Tech Stack
          </motion.div>

          <motion.h2 variants={fadeUp} className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
            Technologies I Work With
          </motion.h2>

          <motion.p variants={fadeUp} className="mt-4 max-w-sm leading-relaxed text-zinc-300">
            Modern tools to build scalable and user-friendly applications.
          </motion.p>

          <motion.a
            variants={fadeUp}
            href="/skills"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand/50 bg-brand/5 px-6 py-3 text-sm font-semibold backdrop-blur hover:bg-brand/15"
          >
            Explore Skills <FiArrowRight className="text-brand" />
          </motion.a>
        </motion.div>

        {/* RIGHT: tech grid */}
        <motion.ul
          variants={gridContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5"
        >
          {techs.map(({ name, icon: Icon, color }) => (
            <motion.li
              key={name}
              variants={tile}
              whileHover={{ y: -8, scale: 1.05 }}
              className="group flex aspect-[4/4.2] cursor-default flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-[border-color,box-shadow] duration-300 hover:border-brand/60 hover:shadow-[0_15px_40px_-10px_rgba(46,230,127,0.5)]"
            >
              <Icon
                className="text-5xl transition-transform duration-300 group-hover:scale-110"
                style={{ color, filter: `drop-shadow(0 0 10px ${color}55)` }}
              />
              <span className="text-sm font-medium text-zinc-200">{name}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}