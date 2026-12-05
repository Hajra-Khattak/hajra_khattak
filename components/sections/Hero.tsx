"use client";

import Image from "next/image";
import {
  motion, useMotionValue, useSpring, useTransform, type Variants,
} from "framer-motion";
import { FiArrowRight, FiDownload, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedinIn, FaXTwitter, FaYoutube } from "react-icons/fa6";

const socials = [
  { icon: FaGithub, href: "https://github.com/Hajra-Khattak", label: "GitHub" },
  { icon: FaLinkedinIn, href: "https://www.linkedin.com/in/hajrakhattak/", label: "LinkedIn" },
  // { icon: FaXTwitter, href: "https://x.com/yourusername", label: "X" },
  // { icon: FaYoutube, href: "https://youtube.com/@yourusername", label: "YouTube" },
  { icon: FiMail, href: "mailto:hajrakhattak45@gmail.com", label: "Email" },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  // 3D tilt following the mouse
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 120, damping: 15 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 15 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function reset() {
    mx.set(0);
    my.set(0);
  }

  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden px-6 pb-10 pt-24 lg:min-h-[100svh]"
    >
      {/* Background glow + grid */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-brand/10 blur-[120px]" />
        <div className="absolute -right-20 bottom-0 h-[600px] w-[600px] rounded-full bg-brand-dark/30 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(#2ee67f 1px, transparent 1px), linear-gradient(90deg, #2ee67f 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
        {/* LEFT: text */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/5 px-4 py-2 text-sm backdrop-blur"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
            </span>
            Available for Opportunities
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-5xl font-extrabold leading-[1.05] sm:text-6xl xl:text-7xl"
          >
            <span className="bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
              Hi, I&apos;m
            </span>
            <br />
            <span className="bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(46,230,127,0.4)]">
              Hajra
            </span>{" "}
            <span className="bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
              Khattak
            </span>
          </motion.h1>

          <motion.h2 variants={item} className="mt-4 text-3xl font-bold text-zinc-200 sm:text-4xl">
            Software Developer
          </motion.h2>

          <motion.p variants={item} className="mt-5 max-w-md text-lg text-zinc-400">
            I build modern, responsive and user-friendly web applications with a
            passion for clean code and beautiful design.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 rounded-full bg-gradient-to-b from-brand-light to-brand px-8 py-4 font-bold text-black shadow-[0_12px_40px_-8px_rgba(46,230,127,0.8),inset_0_2px_0_rgba(255,255,255,0.5)]"
            >
              View My Projects <FiArrowRight />
            </motion.a>
            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 rounded-full border border-brand/40 bg-white/5 px-8 py-4 font-semibold backdrop-blur hover:bg-brand/10"
            >
              Download CV <FiDownload className="text-brand" />
            </motion.a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                whileHover={{ y: -6, scale: 1.1 }}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg shadow-lg backdrop-blur transition-colors hover:border-brand/60 hover:text-brand hover:shadow-[0_0_20px_rgba(46,230,127,0.4)]"
              >
                <Icon />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT: 3D image */}
        {/* RIGHT: 3D image */}
<motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1, delay: 0.4 }}
  onMouseMove={handleMove}
  onMouseLeave={reset}
  className="relative mx-auto h-[480px] w-full max-w-[760px] sm:h-[620px] lg:h-[700px]"
  style={{ perspective: 1200 }}
>
  <motion.div
    className="relative h-full w-full"
    style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
  >
    {/* Perfectly round glowing circle (back layer) */}
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.div
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="aspect-square h-[88%] shrink-0 rounded-full bg-gradient-to-b from-brand/70 to-brand-dark/40 shadow-[0_0_120px_rgba(46,230,127,0.4)]"
      />
    </div>

    {/* Slowly rotating orbit ring with a glowing dot */}
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ transform: "translateZ(20px)" }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="relative aspect-square h-[98%] shrink-0 rounded-full border border-dashed border-brand/40"
      >
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-brand shadow-[0_0_15px_#2ee67f]" />
        <span className="absolute -bottom-1 left-1/3 h-2 w-2 rounded-full bg-brand-light shadow-[0_0_12px_#9dffc4]" />
      </motion.div>
    </div>

    {/* Photo (bigger, floating up and down) */}
    <div
      className="absolute -inset-x-8 -inset-y-4"
      style={{ transform: "translateZ(70px)" }}
    >
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-full w-full"
      >
        <Image
          src="/images/hajra5.webp"
          alt="Hajra Khattak"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 760px"
          className="object-contain object-center"
        />
      </motion.div>
    </div>

    {/* Floating code card */}
    <div className="absolute left-4 top-16" style={{ transform: "translateZ(120px)" }}>
      <motion.div
        animate={{ y: [0, -16, 0], rotate: [-4, 2, -4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-3xl font-bold shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl"
      >
        &lt;/&gt;
      </motion.div>
    </div>

    {/* Sparkles */}
    {[
      { cls: "left-10 top-1/3", z: 100, d: 0 },
      { cls: "right-6 top-2/3", z: 120, d: 1 },
      { cls: "right-1/4 top-12", z: 90, d: 2 },
    ].map((s, i) => (
      <div key={i} className={`absolute ${s.cls}`} style={{ transform: `translateZ(${s.z}px)` }}>
        <motion.div
          animate={{ scale: [1, 1.5, 1], rotate: [0, 90, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity, delay: s.d }}
          className="text-3xl text-brand drop-shadow-[0_0_12px_#2ee67f]"
        >
          ✦
        </motion.div>
      </div>
    ))}

    {/* Tagline */}
    <div className="absolute right-4 top-24" style={{ transform: "translateZ(60px)" }}>
      <motion.p
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="text-lg italic text-brand"
      >
        Dream · Code · Build ♡
      </motion.p>
    </div>
  </motion.div>
</motion.div>
      </div>
    </section>
  );
}