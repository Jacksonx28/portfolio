import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeftRight,
  Github,
  Linkedin,
  Mail,
  Code2,
  Braces,
  Layers3,
  Database,
  Globe2,
  Copy,
  Check,
  Search,
  ChevronRight,
  Cpu,
  GitBranch,
} from "lucide-react";
import { Button } from "./components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./components/ui/dialog";
import { projects, products, hackathons, articles } from "./data/projects";
import { ProductLab } from "./components/product-lab";
import { Header, Hero, Brand, nav } from "./components/intro";
import { Featured, ProjectDetails } from "./components/gallery";
import { Tag, SectionHead, reveal } from "./components/section";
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
                    role: <span className="green">'Frontend engineer'</span>,
                  </div>
                  <div className="indent">
                    also: <span className="green">'Technical writer'</span>,
                  </div>
                  <div className="indent">
                    stack: [<span className="green">'React'</span>,{" "}
                    <span className="green">'TypeScript'</span>],
                  </div>
                  <div className="indent">
                    focus: <span className="green">'Useful products'</span>,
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
                  <div className="comment">
                    // shipping ideas into interfaces
                  </div>
                  <div>
                    <span className="syntax-purple">const</span>{" "}
                    <span className="syntax-blue">products</span> = [
                  </div>
                  {products.slice(0, 6).map((p, i) => (
                    <div key={p.id} className="indent">
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="terminal-product"
                      >
                        '<span className="green">{p.name}</span>'
                      </a>
                      {i < 5 ? "," : ""}
                    </div>
                  ))}
                  <div>];</div>
                </>
              ) : (
                <>
                  <div className="comment">
                    // let’s make the next thing useful.
                  </div>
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
const stacks = [
  {
    category: "Frontend",
    icon: Code2,
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML & CSS",
    ],
  },
  {
    category: "Data & tooling",
    icon: Database,
    items: [
      "Supabase",
      "Cloudflare D1",
      "Git & GitHub",
      "Vite",
      "Figma",
      "Framer Motion",
    ],
  },
  {
    category: "Beyond the UI",
    icon: Layers3,
    items: [
      "Solana",
      "Stellar",
      "Celo",
      "NEAR",
      "Technical writing",
      "API documentation",
    ],
  },
];

function Stack() {
  return (
    <section id="stack" className="surface-section">
      <div className="page-width section">
        <SectionHead title="My stack">
          <div className="stack-links">
            <a className="text-link" href="#github">
              GitHub <ArrowRight size={16} />
            </a>
          </div>
        </SectionHead>
        <div className="stack-layout">
          <div className="stack-grid">
            {stacks.map(({ category, icon: Icon, items }) => (
              <div key={category}>
                <h3 className="stack-category mono">
                  <Icon size={16} />
                  {category}
                </h3>
                <div className="stack-items">
                  {items.map((item, i) => (
                    <motion.div
                      {...reveal}
                      transition={{ duration: 0.4, delay: i * 0.035 }}
                      className="stack-item"
                      key={item}
                    >
                      <Braces size={17} />
                      <span>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <InteractiveTerminal />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="page-width section about-section">
      <div>
        <SectionHead title="About me" />
        <motion.div {...reveal} className="about-copy">
          <p className="about-lead">
            Builder. Writer. <em>Lagos‑made.</em>
          </p>
          <p>
            I started coding at 14. Now I build interfaces for startups and
            communities, and write the technical guides I wish I’d had when I
            started.
          </p>
          <p>
            My work often starts with a question. How can a shop owner protect
            the naira price of a sale? How can a community find the right person
            to contact?
          </p>
          <p>
            I like turning those questions into products people can try for
            themselves.
          </p>
          <div className="about-stats">
            <div>
              <strong>
                5<span>+</span>
              </strong>
              <span className="mono">YEARS BUILDING</span>
            </div>
            <div>
              <strong>
                20<span>+</span>
              </strong>
              <span className="mono">PROJECTS MADE</span>
            </div>
            <div>
              <Globe2 size={27} />
              <span className="mono">REMOTE-FRIENDLY</span>
            </div>
          </div>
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
            <span>6.52° N / 3.38° E</span>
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

function Hackathons() {
  return (
    <section id="hackathons" className="surface-section">
      <div className="page-width section compact-section">
        <SectionHead title="Hackathons">
          <p>From the first prototype to the demo.</p>
        </SectionHead>
        <div className="hackathon-grid">
          {hackathons.map((p, i) => (
            <motion.article
              {...reveal}
              key={p.id}
              transition={{ ...reveal.transition, delay: (i % 2) * 0.09 }}
              className="hackathon-card"
            >
              <div className="eyebrow">
                <Cpu size={16} /> Build 0{i + 1}
              </div>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <div className="tag-row">
                {p.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
              <div className="hackathon-bottom">
                <span className="mono">{p.status}</span>
                <ProjectDetails project={p}>
                  <button className="text-link">
                    Explore build <ArrowUpRight size={16} />
                  </button>
                </ProjectDetails>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Writing() {
  return (
    <section id="writing" className="page-width section">
      <SectionHead title="Writing">
        <a
          className="text-link"
          href="https://medium.com/@Jacksonnn"
          target="_blank"
          rel="noreferrer"
        >
          More on Medium <ArrowUpRight size={17} />
        </a>
      </SectionHead>
      <div className="writing-list">
        {articles.map((a, i) => (
          <motion.a
            {...reveal}
            href={a.url}
            key={a.title}
            target="_blank"
            rel="noreferrer"
            className="writing-row"
            transition={{ ...reveal.transition, delay: i * 0.065 }}
          >
            <span className="writing-index mono">0{i + 1}</span>
            <div>
              <span className="eyebrow">{a.tag}</span>
              <h3>{a.title}</h3>
            </div>
            <ArrowUpRight size={26} />
          </motion.a>
        ))}
      </div>
    </section>
  );
}

function OpenSource() {
  const [count, setCount] = useState(26);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const c = new AbortController();
    const timeout = window.setTimeout(() => c.abort(), 5000);
    fetch("https://api.github.com/users/Jacksonx28", { signal: c.signal })
      .then((r) => {
        if (!r.ok) throw Error("Unavailable");
        return r.json();
      })
      .then((d) => {
        if (typeof d.public_repos === "number") {
          setCount(d.public_repos);
          setLive(true);
        }
      })
      .catch(() => {})
      .finally(() => window.clearTimeout(timeout));
    return () => {
      c.abort();
      window.clearTimeout(timeout);
    };
  }, []);
  return (
    <section id="github" className="github-section surface-section">
      <div className="page-width section compact-section">
        <div className="github-heading">
          <div>
            <div className="eyebrow">
              <Github size={16} /> GITHUB
            </div>
            <h2>Open source</h2>
          </div>
          <a
            className="text-link"
            href={github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub profile <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="github-summary">
          <strong>
            {count}
            <span className="mono">PUBLIC REPOSITORIES</span>
          </strong>
          <span className="mono">
            {live ? "Synced with GitHub" : "GitHub snapshot · Dec 2026"}
            <span className="status-dot" />
          </span>
        </div>
        <div className="repo-grid">
          {[projects[0], projects[2], projects[5]].map((p) => (
            <a
              key={p.id}
              className="repo-card"
              href={`${github}/${p.repo}`}
              target="_blank"
              rel="noreferrer"
            >
              <div>
                <GitBranch size={17} />
                <h3>{p.repo}</h3>
                <ArrowUpRight size={16} />
              </div>
              <p>{p.description}</p>
              <span className="mono">
                <span className="language-dot" />
                {p.id === "nandorrefund" ? "HTML" : "TypeScript"}
              </span>
            </a>
          ))}
        </div>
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
        <div className="eyebrow">
          <span className="status-dot" /> OPEN TO GOOD IDEAS
        </div>
        <h2>
          Let’s build
          <br />
          something <em>useful.</em>
        </h2>
        <p>Have a product in mind or a team that needs a frontend engineer?</p>
        <div className="actions">
          <Button asChild>
            <a
              href={`mailto:${email}?subject=Let%E2%80%99s%20build%20something`}
            >
              Start a conversation <ArrowUpRight {...iconProps} />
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
      <div className="contact-coordinates mono">
        LAGOS, NIGERIA <ArrowLeftRight size={16} aria-hidden="true" /> WHEREVER
        YOU ARE
      </div>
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
    { label: "Explore hackathons", href: "#hackathons", type: "Section" },
    ...projects.map((p) => ({
      label: p.name,
      href: p.url,
      type: hackathons.includes(p) ? "Hackathon" : "Product",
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
        <Stack />
        <About />
        <Hackathons />
        <Writing />
        <OpenSource />
        <Contact />
      </main>
      <Footer />
      <ProductLab open={lab} setOpen={setLab} />
      <CommandPalette open={command} setOpen={setCommand} />
    </MotionConfig>
  );
}
