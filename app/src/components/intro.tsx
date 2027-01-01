import { flushSync } from "react-dom";
import { useEffect, useState, type MouseEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Globe2,
  Menu,
  Command,
  Sun,
  Moon,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "./ui/dialog";
import { Computer } from "./computer";

export const nav = [
  ["Projects", "projects"],
  ["Hackathons", "hackathons"],
  ["Motion", "motion"],
  ["About", "about"],
  ["Writing", "writing"],
];

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Jackson home">
      <img src="./favicon.svg" alt="" width="36" height="36" />
      Jackson
    </a>
  );
}
function ThemeSwitch() {
  const [dark, setDark] = useState(
    () => document.documentElement.dataset.theme === "dark",
  );
  function switchTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#dfedff" : "#0d162e");
    setDark(!dark);
    try {
      localStorage.setItem("jackson-theme", theme);
    } catch {
      /* The switch still works without storage. */
    }
  }
  function revealTheme(event: MouseEvent<HTMLButtonElement>) {
    if (
      !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      switchTheme();
      return;
    }
    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty(
      "--theme-origin",
      `${left + width / 2}px ${top + height / 2}px`,
    );
    document.startViewTransition(() => flushSync(switchTheme));
  }
  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button
      type="button"
      className="theme-switch"
      title={label}
      aria-label={label}
      onClick={revealTheme}
    >
      <Moon className="theme-moon" size={19} aria-hidden />
      <Sun className="theme-sun" size={21} aria-hidden />
    </button>
  );
}
export function Header({
  onCommand,
  onLab,
}: {
  onCommand: () => void;
  onLab: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main > section"),
    );
    const update = () => {
      const y = Math.max(135, window.innerHeight * 0.34);
      const current = sections.find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= y && r.bottom > y;
      });
      setActive(
        current?.id === "projects" && current.dataset.filter === "Hackathons"
          ? "hackathons"
          : (current?.id ?? ""),
      );
      setScrolled(window.scrollY > 28);
    };
    update();
    const observer = new MutationObserver(update);
    const gallery = document.getElementById("projects");
    if (gallery)
      observer.observe(gallery, {
        attributes: true,
        attributeFilter: ["data-filter"],
      });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <header className="navbar" data-scrolled={scrolled}>
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        {nav.map(([name, id]) => (
          <a
            key={id}
            href={"#" + id}
            aria-current={active === id ? "location" : undefined}
          >
            {name}
            {active === id && (
              <motion.span layoutId="current-nav" className="nav-dot" />
            )}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <button
          className="command-shortcut"
          onClick={onCommand}
          aria-label="Open command palette"
          title="Quick links (Ctrl or ⌘ K)"
          aria-keyshortcuts="Control+K Meta+K"
        >
          <Command size={16} />K
        </button>
        <ThemeSwitch />
        <Button size="sm" asChild>
          <a href="#contact">
            Let’s talk <ArrowUpRight size={18} />
          </a>
        </Button>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              className="mobile-menu"
              id="menu-toggle"
              variant="ghost"
              size="icon"
              aria-label="Open navigation"
            >
              <Menu size={24} />
            </Button>
          </DialogTrigger>
          <DialogContent
            className="mobile-nav-dialog"
            toolbar={<DialogTitle>Explore</DialogTitle>}
          >
            <DialogDescription className="sr-only">
              Sections of Jackson’s portfolio
            </DialogDescription>
            <nav aria-label="Mobile navigation">
              {[...nav, ["Toolkit", "stack"], ["Contact", "contact"]].map(
                ([name, id], i) => (
                  <a href={"#" + id} key={id} onClick={() => setOpen(false)}>
                    <span className="mono" aria-hidden="true">
                      0{i + 1}
                    </span>
                    {name}
                    <ArrowUpRight size={23} />
                  </a>
                ),
              )}
            </nav>
            <Button
              onClick={() => {
                setOpen(false);
                onLab();
              }}
            >
              Open product lab <ArrowUpRight size={18} />
            </Button>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
}
const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Lagos",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});
function LagosClock() {
  const [time, setTime] = useState(() => timeFormat.format(new Date()));
  useEffect(() => {
    const timer = setInterval(
      () => setTime(timeFormat.format(new Date())),
      10000,
    );
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="lagos-clock">
      <Globe2 size={16} />
      Lagos, NG <span className="clock-time">{time} WAT</span>
    </span>
  );
}
export function Hero({ onLab }: { onLab: () => void }) {
  const reduced = useReducedMotion();
  function enter(index: number) {
    return {
      initial: reduced ? (false as const) : { opacity: 0, y: 18 },
      animate: { opacity: 1, y: 0 },
      transition: {
        duration: 0.58,
        delay: index * 0.04,
        ease: [0.2, 0.8, 0.2, 1] as const,
      },
    };
  }
  return (
    <section id="home" className="hero">
      <div className="page-width hero-inner">
        <div className="hero-copy">
          <motion.div {...enter(0)} className="availability">
            <img src="./israel-portrait.jpg" alt="" width="46" height="46" />
            <span>
              <strong>Hi, I’m Jackson</strong>
              <span className="hello-status">
                <span className="status-dot" />
                Available for work
              </span>
            </span>
          </motion.div>
          <h1>
            <motion.span {...enter(1)}>I design &amp; build</motion.span>{" "}
            <motion.span {...enter(2)}>
              digital{" "}
              <em>
                products.
                <svg
                  viewBox="0 0 340 18"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <motion.path
                    initial={reduced ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.58, delay: 0.6, ease: "easeOut" }}
                    d="M4 14Q108 -3 260 6T327 11Q266 7 207 9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                </svg>
              </em>
            </motion.span>
          </h1>
          <motion.p {...enter(3)} className="hero-description">
            I’m a product designer, full-stack engineer and writer in Lagos. I
            build crypto products and take client projects from design to
            launch.
          </motion.p>
          <motion.div {...enter(4)} className="actions hero-actions">
            <Button asChild>
              <a href="#projects">
                View projects <ArrowDown size={18} />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="./israel-jackson-cv.pdf" download="Jackson-CV.pdf">
                Download CV <Download size={17} />
              </a>
            </Button>
          </motion.div>
          <motion.div {...enter(5)} className="hero-links">
            <LagosClock />
            <button onClick={onLab} className="lab-link" aria-haspopup="dialog">
              Product lab <ArrowUpRight size={16} />
            </button>
          </motion.div>
        </div>
        <Computer onOpen={onLab} />
      </div>
    </section>
  );
}
