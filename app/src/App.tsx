import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Code2,
  Copy,
  Check,
  Search,
  ChevronRight,
  ChevronDown,
  Bookmark,
} from "lucide-react";
import { Button } from "./components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./components/ui/dialog";
import { projects, featured, articles } from "./data/projects";
import { ProductLab } from "./components/product-lab";
import { Header, Hero, Brand, nav } from "./components/intro";
import { Featured } from "./components/gallery";
import { SectionHead, reveal } from "./components/section";
const email = "israeljackson854@gmail.com";
const github = "https://github.com/Jacksonx28";
const iconProps = { size: 18, "aria-hidden": true as const };

function InteractiveTerminal() {
  const [mode, setMode] = useState<"profile" | "projects" | "contact">(
    "profile",
  );
  return (
    <motion.div {...reveal} className="terminal-wrap">
      <div className="terminal-card">
        <div className="terminal-bar">
          <span className="terminal-dots">
            <i />
            <i />
            <i />
          </span>
          <span>israel.ts</span>
          <Code2 size={15} />
        </div>
        <div className="terminal-code" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {mode === "profile" ? (
                <>
                  <div className="comment">// Lagos, Nigeria</div>
                  <div>
                    <span className="syntax-purple">export const</span>{" "}
                    <span className="syntax-blue">israel</span> = {"{"}
                  </div>
                  <div className="indent">
                    role: <span className="green">'Full-stack engineer'</span>,
                  </div>
                  <div className="indent">
                    also: <span className="green">'Product designer'</span>,
                  </div>
                  <div className="indent">
                    stack: [<span className="green">'React'</span>,{" "}
                    <span className="green">'TypeScript'</span>],
                  </div>
                  <div className="indent">
                    focus: <span className="green">'Payments & Web3'</span>,
                  </div>
                  <div className="indent">
                    available: <span className="syntax-purple">true</span>
                  </div>
                  <div>
                    {"}"}
                    <span className="green">;</span>
                  </div>
                </>
              ) : mode === "projects" ? (
                <>
                  <div className="comment">// open a project</div>
                  <div>
                    <span className="syntax-purple">const</span>{" "}
                    <span className="syntax-blue">products</span> = [
                  </div>
                  {featured.map((p, i) => (
                    <div key={p.id} className="indent">
                      <a
                        href={p.url ?? "#project-" + p.id}
                        target={p.url ? "_blank" : undefined}
                        rel="noreferrer"
                        className="terminal-product"
                      >
                        '<span className="green">{p.name}</span>'
                      </a>
                      {i < featured.length - 1 ? "," : ""}
                    </div>
                  ))}
                  <div>];</div>
                </>
              ) : (
                <>
                  <div className="comment">// reach me in Lagos</div>
                  <div>
                    <span className="syntax-purple">await</span>{" "}
                    <span className="syntax-blue">startConversation</span>({"{"}
                  </div>
                  <div className="indent">
                    to:{" "}
                    <a href={`mailto:${email}`} className="green">
                      '{email}'
                    </a>
                    ,
                  </div>
                  <div className="indent">
                    location: <span className="green">'Lagos, Nigeria'</span>,
                  </div>
                  <div className="indent">
                    remote: <span className="syntax-purple">true</span>
                  </div>
                  <div>{"}"});</div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <div
          className="terminal-tabs"
          role="group"
          aria-label="Explore terminal"
        >
          {(["profile", "projects", "contact"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              aria-pressed={mode === m}
            >
              <span className="green">›</span> {m}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
const jobs = [
  [
    "2023 – Now",
    "Freelance",
    "Product design, development and technical writing",
  ],
  ["2022 – 23", "Pulse Digital Studio", "Junior frontend developer"],
  ["2021 – 22", "Brightframe Media", "Content and social media writer"],
  ["Education", "Federal University of Ekiti", "B.Sc. in Computer Science"],
];
function About() {
  return (
    <section id="about" className="page-width section about-section">
      <div>
        <SectionHead title="About me" />
        <motion.div {...reveal} className="about-copy">
          <p>
            I started coding at 14. These days I split my time between designing
            products, building them and writing the guides I wish I’d had when I
            started.
          </p>
          <p>
            Community Pulse came out of my own work in Web3. I kept asking
            around for the person in charge of a collaboration, so I built a
            directory.
          </p>
          <dl className="timeline">
            {jobs.map(([time, team, role]) => (
              <div key={team}>
                <dt>{time}</dt>
                <dd>
                  <strong>{team}</strong>
                  <span>{role}</span>
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
      <motion.div {...reveal} className="portrait-column">
        <div className="portrait-frame">
          <img
            src="./israel-portrait.jpg"
            alt="Israel Jackson"
            loading="lazy"
            width="720"
            height="960"
          />
          <span className="tape" aria-hidden="true" />
          <div className="portrait-caption mono">
            <span>ISRAEL JACKSON</span>
            <span>LAGOS, NG</span>
          </div>
        </div>
        <div className="portrait-note mono">
          <span className="status-dot" />
          Lagos, Nigeria
        </div>
      </motion.div>
    </section>
  );
}

const tools = [
  ["Design", "Figma, prototyping, design systems and accessibility"],
  ["Development", "React, Next.js, TypeScript, Tailwind CSS and Supabase"],
  ["Web3", "Wallet integration, Solana, Stellar, NEAR and Celo"],
  ["Writing", "API references, onboarding guides and technical articles"],
];
function Toolkit() {
  const [count, setCount] = useState<number | null>(null);
  const [open, setOpen] = useState(() =>
    ["#stack", "#github"].includes(location.hash),
  );
  useEffect(() => {
    const sync = () => {
      if (["#stack", "#github"].includes(location.hash)) setOpen(true);
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    if (!open || count !== null) return;
    const controller = new AbortController();
    fetch("https://api.github.com/users/Jacksonx28", {
      signal: controller.signal,
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (typeof data?.public_repos === "number") setCount(data.public_repos);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [open, count]);
  return (
    <section id="stack" className="page-width toolkit">
      <span id="github" className="gallery-anchor" aria-hidden="true" />
      <h2>
        <button
          aria-expanded={open}
          aria-controls="toolkit-content"
          onClick={() => setOpen((v) => !v)}
        >
          <Code2 size={22} /> My toolkit &amp; GitHub <ChevronDown size={21} />
        </button>
      </h2>
      <div hidden={!open} id="toolkit-content">
        <div className="stack-layout">
          <div>
            <dl className="timeline">
              {tools.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              <Github size={18} />{" "}
              {count !== null
                ? count + " public repos on GitHub"
                : "Find me on GitHub"}{" "}
              <ArrowUpRight size={16} />
            </a>
          </div>
          {open && <InteractiveTerminal />}
        </div>
      </div>
    </section>
  );
}

const bookmarksKey = "ij-reading-list";
type Shelf = "Medium" | "X Thread" | "Saved";
function Writing() {
  const [shelf, setShelf] = useState<Shelf>("Medium");
  const [saved, setSaved] = useState<string[]>(() => {
    try {
      const values = JSON.parse(localStorage.getItem(bookmarksKey) ?? "[]");
      return articles
        .filter((a) => Array.isArray(values) && values.includes(a.url))
        .map((a) => a.url);
    } catch {
      return [];
    }
  });
  const [temporary, setTemporary] = useState(false);
  function toggle(url: string) {
    const next = saved.includes(url)
      ? saved.filter((s) => s !== url)
      : [...saved, url];
    setSaved(next);
    try {
      localStorage.setItem(bookmarksKey, JSON.stringify(next));
    } catch {
      setTemporary(true);
    }
  }
  const visible = articles.filter((a) =>
    shelf === "Saved" ? saved.includes(a.url) : a.platform === shelf,
  );
  return (
    <section id="writing" className="page-width section">
      <SectionHead title="Writing">
        <div className="filter-group" role="group" aria-label="Filter writing">
          {(["Medium", "X Thread", "Saved"] as const).map((label) => (
            <button
              key={label}
              aria-pressed={shelf === label}
              onClick={() => setShelf(label)}
            >
              {shelf === label && (
                <motion.span className="filter-pill" layoutId="shelf" />
              )}
              {label === "X Thread" ? "X threads" : label}
              {label === "Saved" && saved.length > 0 ? " " + saved.length : ""}
            </button>
          ))}
        </div>
      </SectionHead>
      <div aria-live="polite">
        {visible.map((article, i) => {
          const active = saved.includes(article.url);
          return (
            <motion.div
              className="story"
              key={article.url}
              {...reveal}
              transition={{ duration: 0.3, delay: i * 0.03 }}
            >
              <a href={article.url} target="_blank" rel="noreferrer">
                <span className="mono">{article.platform}</span>
                <h3>{article.title}</h3>
                <ArrowUpRight size={22} />
              </a>
              <button
                aria-label={
                  (active ? "Remove bookmark for " : "Save ") + article.title
                }
                aria-pressed={active}
                onClick={() => toggle(article.url)}
                title={active ? "Remove bookmark" : "Save to this browser"}
              >
                <Bookmark size={20} fill={active ? "currentColor" : "none"} />
              </button>
            </motion.div>
          );
        })}
        {!visible.length && (
          <p className="shelf-empty">
            Tap a bookmark on an article or thread to save it here.
          </p>
        )}
        {temporary && (
          <p>Bookmarks will only last until you refresh this page.</p>
        )}
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setError(false);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setError(true);
    }
  }
  return (
    <section id="contact" className="page-width section contact-section">
      <motion.div {...reveal}>
        <h2>
          Work <em>with me.</em>
        </h2>
        <p>
          I’m available for product design and full-stack engineering roles.
        </p>
        <div className="actions">
          <Button asChild>
            <a href={`mailto:${email}?subject=Working%20together`}>
              Email Israel <ArrowUpRight {...iconProps} />
            </a>
          </Button>
          <Button variant="outline" onClick={copy}>
            {copied ? <Check {...iconProps} /> : <Copy {...iconProps} />}{" "}
            {copied ? "Email copied" : "Copy email"}
          </Button>
        </div>
        <div className="contact-email">
          <a href={`mailto:${email}`}>{email}</a>
          <span role="status" className="mono">
            {error
              ? "Copy unavailable — use the email link above."
              : copied
                ? "Ready to paste."
                : ""}
          </span>
        </div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="page-width footer-top">
        <Brand />
        <div className="social-links">
          <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={19} />
          </a>
          <a
            href="https://www.linkedin.com/in/israeljackson854/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={19} />
          </a>
          <a
            href="https://x.com/kingjackson_eth"
            target="_blank"
            rel="noreferrer"
            aria-label="X"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              aria-hidden="true"
              fill="currentColor"
            >
              <path d="M3 2h5.9l4.7 6.6L19.4 2H22l-7.1 8.2L22.8 22h-6l-5.2-7.5L5 22H2.4l8-9.2zm3.4 1.8L17.8 20h1.6L8 3.8Z" />
            </svg>
          </a>
          <a href={`mailto:${email}`} aria-label="Email">
            <Mail size={19} />
          </a>
        </div>
      </div>
      <div className="page-width footer-bottom mono">
        <span>© {new Date().getFullYear()} Israel Jackson</span>
        <span>Made in Lagos</span>
        <a href="#home">
          BACK TO TOP <ArrowUpRight size={13} />
        </a>
      </div>
    </footer>
  );
}

function CommandPalette({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  const [q, setQ] = useState("");
  useEffect(() => {
    if (!open) setQ("");
  }, [open]);
  const items = [
    ...[...nav, ["Contact", "contact"]].map(([label, id]) => ({
      label: `Go to ${label}`,
      href: `#${id}`,
      type: "Section",
    })),
    { label: "Toolkit & GitHub", href: "#stack", type: "Section" },
    ...projects.map((p) => ({
      label: p.name,
      href: p.url ?? "#project-" + p.id,
      type: p.hackathon ? "Hackathon" : p.client ? "Client" : "Product",
    })),
    { label: "Download CV", href: "./israel-jackson-cv.pdf", type: "Document" },
  ].filter((i) =>
    i.label
      .toLowerCase()
      .replace(/\s/g, "")
      .includes(q.toLowerCase().replace(/\s/g, "")),
  );
  const listRef = useRef<HTMLDivElement>(null);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="command-dialog">
        <DialogTitle className="sr-only">Command palette</DialogTitle>
        <DialogDescription className="sr-only">
          Search sections, products and your next destination. Use Tab to
          navigate results and Enter to open.
        </DialogDescription>
        <label className="command-input">
          <Search size={19} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Where would you like to go?"
            aria-label="Search commands"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                listRef.current?.querySelector<HTMLAnchorElement>("a")?.click();
              }
              if (e.key === "ArrowDown") {
                e.preventDefault();
                listRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
              }
            }}
          />
        </label>
        <div className="command-results" ref={listRef}>
          {items.map((i) => (
            <a
              key={i.label}
              href={i.href}
              download={i.type === "Document" || undefined}
              target={i.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              <span>{i.label}</span>
              <span className="mono">
                {i.type}
                <ChevronRight size={14} />
              </span>
            </a>
          ))}
          {!items.length && <p>No matches. Try a project name.</p>}
        </div>
        <div className="command-help mono">
          TAB TO NAVIGATE <span>ENTER TO OPEN · ESC TO CLOSE</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function App() {
  const [command, setCommand] = useState(false);
  const [lab, setLab] = useState(false);
  const openLab = () => setLab(true);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        if (
          document.querySelector('[role="dialog"]') &&
          !document.querySelector(".command-dialog")
        )
          return;
        e.preventDefault();
        setCommand((v) => !v);
      }
    };
    window.addEventListener("keydown", key);
    const path = window.location.pathname;
    const id =
      window.location.hash.slice(1) ||
      (path.endsWith("portfolio.html")
        ? "projects"
        : path.endsWith("writing.html")
          ? "writing"
          : path.endsWith("notices.html")
            ? "contact"
            : "");
    if (id)
      window.requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView({ behavior: "instant" }),
      );
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header onCommand={() => setCommand(true)} onLab={openLab} />
      <main id="main">
        <Hero onLab={openLab} />
        <Featured />
        <About />
        <Toolkit />
        <Writing />
        <Contact />
      </main>
      <Footer />
      <ProductLab open={lab} setOpen={setLab} />
      <CommandPalette open={command} setOpen={setCommand} />
    </MotionConfig>
  );
}
