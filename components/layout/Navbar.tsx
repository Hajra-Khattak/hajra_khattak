"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

import {
  FiHome, FiUser, FiCode, FiBriefcase, FiFolder,
  FiMessageSquare, FiMail, FiArrowRight, FiMenu, FiX,
} from "react-icons/fi";

const links = [
  { id: "home", label: "Home", icon: FiHome },
  { id: "about", label: "About", icon: FiUser },
  { id: "skills", label: "Skills", icon: FiCode },
  { id: "experience", label: "Experience", icon: FiBriefcase },
  { id: "projects", label: "Projects", icon: FiFolder },
//   { id: "testimonials", label: "Testimonials", icon: FiMessageSquare },
  { id: "contact", label: "Contact", icon: FiMail },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  // highlight the link of the section currently on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <a href="#home" className="text-3xl font-black tracking-tighter">
          HK<span className="text-brand">&gt;</span>
        </a>

        {/* Desktop pill */}
        <nav className="hidden rounded-full border border-brand/20 bg-white/5 p-1.5 shadow-[0_0_40px_-10px_rgba(46,230,127,0.4)] backdrop-blur-xl lg:block">
          <ul className="flex items-center gap-1">
            {links.map(({ id, label, icon: Icon }) => (
              <li key={id} className="relative">
                <a
                  href={`#${id}`}
                  onClick={() => setActive(id)}
                  className={`relative z-10 flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                    active === id ? "text-white" : "text-zinc-300 hover:text-brand"
                  }`}
                >
                  <Icon className="text-base" />
                  {label}
                </a>
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-b from-brand-dark to-[#0a3d25] shadow-[0_0_20px_rgba(46,230,127,0.5)]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
           <ThemeToggle />
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="hidden items-center gap-2 rounded-full bg-gradient-to-b from-brand to-[#1fb862] px-6 py-3 text-sm font-bold text-black shadow-[0_8px_30px_-6px_rgba(46,230,127,0.7)] sm:flex"
          >
            Let&apos;s Talk <FiArrowRight />
          </motion.a>

          <button
            onClick={() => setOpen(!open)}
            className="rounded-full border border-brand/20 bg-white/5 p-3 text-xl lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-3 max-w-7xl rounded-3xl border border-brand/20 bg-black/80 p-4 backdrop-blur-xl lg:hidden"
          >
            {links.map(({ id, label, icon: Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-zinc-200 hover:bg-brand/10 hover:text-brand"
              >
                <Icon /> {label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}