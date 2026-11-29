"use client";

import { useState } from "react";
import Image from "next/image";
import {
  motion, useMotionValue, useSpring, useTransform, type Variants,
} from "framer-motion";
import { FiFolder, FiExternalLink, FiArrowRight } from "react-icons/fi";

type Project = {
  title: string;
  image: string;
  tags: string[];
  liveUrl: string; // <-- put your live link here
};

const projects: Project[] = [
  {
    title: "Expense Splitter",
    image: "/images/projects/expense-splitter.webp",
    tags: ["React", "Tailwind"],
    liveUrl: "https://expense-splitter-henna-ten.vercel.app/",
  },
  {
    title: "Click & Bite",
    image: "/images/projects/click-and-bite.webp",
    tags: ["Laravel", "PHP"],
    liveUrl: "https://your-click-and-bite.com",
  },
  {
    title: "Task Flow AI",
    image: "/images/projects/taskflow-ai.webp",
    tags: ["React","Tailwind", "Firebase"],
    liveUrl: "https://taskflow-ai-chi-ashy.vercel.app/",
  },
  {
    title: "Glow by Odesa",
    image: "/images/projects/glow-by-odesa.webp",
    tags: ["Next.js", "Tailwind"],
    liveUrl: "https://glow-by-odeta-vert.vercel.app/",
  },
//   {
//     title: "BZU Digitalization",
//     image: "/images/projects/bzu-digitalization.webp",
//     tags: ["React", "Next.js"],
//     liveUrl: "https://your-bzu-project.com",
//   },
  {
    title: "WordPress Websites",
    image: "/images/projects/cremencing.webp",
    tags: ["WordPress", "Elementor"],
    liveUrl: "https://your-wordpress-site.com",
  },
  {
    title: "Shopify Store",
    image: "/images/projects/monicaluve.webp",
    tags: ["Shopify", "Customization"],
    liveUrl: "https://your-store.myshopify.com",
  },
];

const headerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const gridContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const cardIn: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

// Screenshot that quietly disappears if the file is missing
function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px"
      onError={() => setFailed(true)}
      className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
    />
  );
}

function ProjectCard({ project }: { project: Project }) {
  // gentle 3D tilt toward the mouse
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 150, damping: 18 });

  function handleMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function reset() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.li variants={cardIn}>
      <motion.a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} live site`}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        whileHover={{ y: -8 }}
        className="group block overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-lg backdrop-blur-xl transition-[border-color,box-shadow] duration-300 hover:border-brand/60 hover:shadow-[0_25px_60px_-15px_rgba(46,230,127,0.5)]"
      >
        {/* Screenshot */}
        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-brand-dark/60 to-[#04120b]">
          <ProjectImage src={project.image} alt={`${project.title} screenshot`} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        {/* Info */}
        <div className="flex items-start justify-between gap-3 p-5">
          <div>
            <h3 className="text-lg font-bold text-white">{project.title}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-medium text-zinc-100"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-zinc-300 transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-black group-hover:shadow-[0_0_20px_rgba(46,230,127,0.6)]">
            <FiExternalLink />
          </span>
        </div>
      </motion.a>
    </motion.li>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden px-6 py-20">
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-brand/10 blur-[120px]" />
        <div className="absolute -right-32 bottom-0 h-[460px] w-[460px] rounded-full bg-brand-dark/30 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          variants={headerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <motion.div variants={fadeUp} className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-b from-brand to-brand-dark text-xl text-black shadow-[0_0_25px_rgba(46,230,127,0.5)]">
                <FiFolder />
              </span>
              <h2 className="text-3xl font-extrabold sm:text-4xl">My Projects</h2>
            </motion.div>
            <motion.p variants={fadeUp} className="mt-3 text-zinc-400">
              A showcase of my work
            </motion.p>
          </div>

          <motion.a
            variants={fadeUp}
            href="/projects"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black shadow-[0_10px_30px_-8px_rgba(255,255,255,0.4)]"
          >
            View All Projects <FiArrowRight />
          </motion.a>
        </motion.div>

        {/* Cards */}
        <motion.ul
          variants={gridContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}