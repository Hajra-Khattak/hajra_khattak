"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn,  } from "react-icons/fa6";
import {  FiMail } from "react-icons/fi";

const links = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

const socials = [
  { icon: FaGithub, href: "https://github.com/Hajra-Khattak", label: "GitHub" },
  { icon: FaLinkedinIn, href: "https://www.linkedin.com/in/hajrakhattak/", label: "LinkedIn" },
  // { icon: FaXTwitter, href: "https://x.com/yourusername", label: "X" },
  // { icon: FaYoutube, href: "https://youtube.com/@yourusername", label: "YouTube" },
  { icon: FiMail, href: "mailto:hajrakhattak45@gmail.com", label: "Email" },
];

// One wave period is 1440 wide; two periods side by side so it can loop seamlessly
const WAVE =
  "M0 80 C 240 0, 480 0, 720 60 S 1200 120, 1440 80 C 1680 0, 1920 0, 2160 60 S 2640 120, 2880 80";

function Waves() {
  return (
    <div className="pointer-events-none relative h-24 w-full overflow-hidden sm:h-28">
      {/* Back wave (slower, softer) */}
      <motion.svg
        viewBox="0 0 2880 120"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-full w-[200%]"
        animate={{ x: ["-50%", "0%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <linearGradient id="waveFillBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f7a45" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#2ee67f" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${WAVE} V120 H0 Z`} fill="url(#waveFillBack)" />
      </motion.svg>

      {/* Front wave with glowing line */}
      <motion.svg
        viewBox="0 0 2880 120"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-[85%] w-[200%]"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <linearGradient id="waveFillFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2ee67f" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#030806" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${WAVE} V120 H0 Z`} fill="url(#waveFillFront)" />
        <path
  d={WAVE}
  fill="none"
  strokeWidth="2"
  vectorEffect="non-scaling-stroke"
  style={{ stroke: "var(--color-brand-light)", filter: "drop-shadow(0 0 6px #2ee67f)" }}
/>
      </motion.svg>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-background">
      <Waves />

      <div className="border-t border-brand/20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-6 lg:flex-row"
        >
          {/* Logo + copyright */}
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-8">
            <Link href="/#home" className="text-3xl font-black tracking-tighter">
              HK<span className="text-brand">&gt;</span>
            </Link>
            <p className="text-sm text-zinc-300">
              &copy; 2026 Hajra Khattak. All rights reserved.
            </p>
          </div>

          {/* Links + socials */}
          <div className="flex flex-col items-center gap-6 md:flex-row">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="relative text-white transition-colors hover:text-brand after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-brand after:transition-all after:duration-300 hover:after:w-full"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <span className="hidden h-12 w-px bg-brand/30 md:block" />

            <ul className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <li key={label}>
                  <motion.a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ y: -5, scale: 1.1 }}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-white transition-colors hover:border-brand/60 hover:text-brand hover:shadow-[0_0_20px_rgba(46,230,127,0.4)]"
                  >
                    <Icon />
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}