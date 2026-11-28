export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-zinc-500 sm:flex-row">
        <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="https://github.com/yourusername" target="_blank" rel="noreferrer" className="hover:text-black dark:hover:text-white">
            GitHub
          </a>
          <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer" className="hover:text-black dark:hover:text-white">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}