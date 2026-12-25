import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const mobileNavigation = [
  { label: "About", href: "#about" },
  { label: "Selected Work", href: "#work" },
  { label: "Digital Toolkit", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeInverted, setThemeInverted] = useState(false);
  const menuButtonRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const homePrefix = pathname === "/" ? "" : "/";

  function toggleTheme() {
    const nextTheme = !themeInverted;
    document.documentElement.classList.toggle("theme-inverted", nextTheme);
    setThemeInverted(nextTheme);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleHeaderKeyDown(event) {
    if (event.key === "Escape" && menuOpen) {
      closeMenu();
      menuButtonRef.current?.focus();
    }
  }

  return (
    <header
      onKeyDown={handleHeaderKeyDown}
      className="sticky top-0 z-50 w-full border-b border-warm-border bg-warm-ivory transition-colors duration-state-change"
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-2 px-5 md:h-20 md:gap-6 md:px-10">
        <a
          href={`${homePrefix}#hero`}
          className="group inline-flex shrink-0 items-center gap-2.5"
          onClick={closeMenu}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-near-black font-display text-label-sm text-warm-ivory transition-colors duration-state-change group-hover:bg-orange-accent group-hover:text-near-black md:h-8 md:w-8 md:text-label-md">
            W
          </span>
          <span className="font-display text-body-md font-bold tracking-tight text-near-black theme-ink md:text-headline-lg-mobile">
            WebCoder
          </span>
        </a>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Primary navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={`${homePrefix}${item.href}`}
              className="nav-link font-label text-label-lg text-near-black theme-ink transition-colors duration-state-change hover:text-orange-deep"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={`Switch to ${themeInverted ? "light" : "dark"} theme`}
            onClick={toggleTheme}
            className="theme-surface-alt theme-border flex h-9 w-9 items-center justify-center rounded-full border border-warm-border bg-ivory-surface text-near-black theme-ink transition-colors duration-state-change hover:border-orange-accent md:h-10 md:w-10"
          >
            {themeInverted ? (
              <Sun aria-hidden="true" size={18} />
            ) : (
              <Moon aria-hidden="true" size={18} />
            )}
          </button>

          <a
            href={`${homePrefix}#contact`}
            onClick={closeMenu}
            className="inline-flex items-center gap-1 rounded-full bg-orange-accent px-3.5 py-2 font-label text-label-sm text-near-black transition-colors duration-state-change hover:bg-near-black hover:text-warm-ivory md:gap-2 md:px-5 md:py-2.5 md:text-label-lg"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-near-black text-near-black theme-ink lg:hidden md:h-10 md:w-10"
          >
            {menuOpen ? (
              <X aria-hidden="true" size={19} />
            ) : (
              <Menu aria-hidden="true" size={19} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="theme-surface-alt overflow-hidden border-t border-warm-border bg-ivory-surface lg:hidden"
            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          >
            <div className="mx-auto flex max-w-[1360px] flex-col gap-1 px-5 py-5 md:px-10">
              {mobileNavigation.map((item) => (
                <a
                  key={item.href}
                  href={`${homePrefix}${item.href}`}
                  onClick={closeMenu}
                  className="nav-link w-fit py-1 font-display text-headline-lg-mobile text-near-black theme-ink"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
