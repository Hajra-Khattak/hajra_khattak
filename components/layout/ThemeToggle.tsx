"use client";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { FiSun, FiMoon } from "react-icons/fi";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <motion.button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      whileTap={{ scale: 0.92 }}
      aria-label="Toggle light and dark mode"
      className="relative flex h-10 w-[72px] shrink-0 items-center rounded-full border border-brand/30 bg-white/5 px-1 backdrop-blur-xl transition-colors hover:border-brand/60"
    >
      {/* faint icons on the track */}
      <FiSun className="absolute left-3 text-sm text-zinc-400" />
      <FiMoon className="absolute right-3 text-sm text-zinc-400" />

      {/* sliding knob: left in light mode, right in dark mode */}
      <span className="relative z-10 flex h-8 w-8 translate-x-0 items-center justify-center rounded-full bg-gradient-to-b from-brand-light to-brand text-black shadow-[0_0_18px_rgba(46,230,127,0.6)] transition-transform duration-300 ease-out dark:translate-x-8">
        <FiSun className="dark:hidden" />
        <FiMoon className="hidden dark:block" />
      </span>
    </motion.button>
  );
}