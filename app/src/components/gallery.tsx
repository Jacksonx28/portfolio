import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Search,
  Github,
  X,
  PanelTopOpen,
  MousePointer2,
} from "lucide-react";
import { projects, products, hackathons, type Project } from "../data/projects";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { SectionHead, Tag } from "./section";
const groups = {
  Products: products,
  Hackathons: hackathons,
  "All builds": projects,
};
type Filter = keyof typeof groups;

function BuildDialog({
  project: p,
  prev,
  next,
}: {
  project: Project;
  prev?: () => void;
  next?: () => void;
}) {
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (content.current) content.current.scrollTop = 0;
  }, [p]);
  return (
    <DialogContent className="build-dialog" ref={content}>
      <div className="build-header">
        <div aria-live="polite">
          <p className="eyebrow">{p.tag}</p>
          <DialogTitle className="dialog-title">{p.name}</DialogTitle>
        </div>
        {prev && next && (
          <div className="build-nav">
            <button aria-label="Previous project" onClick={prev}>
              <ArrowLeft size={20} />
            </button>
            <button aria-label="Next project" onClick={next}>
              <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>
      <motion.div
        key={p.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
      >
        <DialogDescription className="dialog-description">
          {p.description}
        </DialogDescription>
        {p.image && (
          <div className="detail-frame" data-product={p.id}>
            <img
              className="detail-image"
              src={"./previews/" + p.image + ".webp"}
              alt={p.name + " website preview"}
            />
          </div>
        )}
        <div className="detail-grid">
          <div>
            <h3>The problem</h3>
            <p>{p.problem}</p>
          </div>
          <div>
            <h3>The approach</h3>
            <p>{p.solution}</p>
          </div>
        </div>
        <div className="tag-row">
          {p.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
        <p className="detail-status">
          <span className="status-dot" />
          {p.status}
        </p>
      </motion.div>
      <div className="actions">
        <Button asChild>
          <a href={p.url} target="_blank" rel="noreferrer">
            Open product <ArrowUpRight size={18} />
          </a>
        </Button>
        <Button variant="outline" asChild>
          <a
            href={"https://github.com/Jacksonx28/" + p.repo}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={17} /> Source code
          </a>
        </Button>
      </div>
    </DialogContent>
  );
}
export function ProjectDetails({
  project,
  children,
}: {
  project: Project;
  children: ReactNode;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <BuildDialog project={project} />
    </Dialog>
  );
}
function Tile({
  p,
  index,
  open,
  ref,
}: {
  p: Project;
  index: number;
  open: () => void;
  ref?: Ref<HTMLElement>;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.article
      ref={ref}
      layout="position"
      id={"project-" + p.id}
      className="project-tile"
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 60px 0px" }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.4,
        ease: [0.22, 0.72, 0.32, 1],
        delay: (index % 2) * 0.06,
      }}
    >
      <button
        className="tile-image"
        aria-label={"Explore " + p.name}
        aria-haspopup="dialog"
        data-product={p.id}
        onClick={open}
      >
        {p.image ? (
          <span className="browser-window" aria-hidden="true">
            <span className="browser-tools">
              <i />
              <i />
              <i />
            </span>
            <img
              src={"./previews/" + p.image + ".webp"}
              loading={index < 2 ? "eager" : "lazy"}
              alt=""
              width="1348"
              height="926"
            />
          </span>
        ) : (
          <span className="tile-glyph" aria-hidden="true">
            <MousePointer2 size={58} />
            {p.name}
          </span>
        )}
        <span className="preview-hint">
          <PanelTopOpen size={18} /> Behind the build
        </span>
      </button>
      <div className="tile-info">
        <div>
          <h3>
            <button onClick={open} aria-haspopup="dialog">
              {p.name}
            </button>
          </h3>
          <p>{p.tag}</p>
        </div>
        <a
          href={p.url}
          target="_blank"
          rel="noreferrer"
          className="external-icon"
          aria-label={"Visit " + p.name}
          title={"Open " + p.name}
        >
          <ArrowUpRight size={23} />
        </a>
      </div>
    </motion.article>
  );
}
export function Featured() {
  const [filter, setFilter] = useState<Filter>("Products");
  const [query, setQuery] = useState("");
  const [searching, search] = useState(false);
  const [selected, select] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);
  const openSearch = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (searching) input.current?.focus();
  }, [searching]);
  function closeSearch() {
    search(false);
    setQuery("");
    requestAnimationFrame(() => openSearch.current?.focus());
  }
  const normalized = query.toLowerCase().replace(/\s/g, "");
  const shown = groups[filter].filter((p) =>
    [p.name, p.tag, p.status, p.description, ...p.stack].some((s) =>
      s.toLowerCase().replace(/\s/g, "").includes(normalized),
    ),
  );
  const step = (by: number) => {
    if (selected)
      select(
        shown[(shown.indexOf(selected) + by + shown.length) % shown.length],
      );
  };
  const visible = showAll || normalized ? shown : shown.slice(0, 6);
  return (
    <section id="projects" className="page-width section projects">
      <SectionHead title="Selected projects">
        <div className="explorer-tools">
          <div
            className="filter-group"
            role="group"
            aria-label="Filter projects"
          >
            {(Object.keys(groups) as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => {
                  setFilter(f);
                  setShowAll(true);
                }}
                aria-pressed={f === filter}
              >
                {filter === f && (
                  <motion.span
                    layoutId="filter-pill"
                    className="filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 33 }}
                  />
                )}
                <span>{f}</span>
              </button>
            ))}
          </div>
          <button
            className="search-toggle"
            ref={openSearch}
            aria-label="Search projects"
            aria-expanded={searching}
            onClick={() => (searching ? closeSearch() : search(true))}
          >
            {searching ? <X size={19} /> : <Search size={19} />}
          </button>
        </div>
      </SectionHead>
      <AnimatePresence>
        {searching && (
          <motion.div
            className="search-box"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <Search size={20} />
            <input
              ref={input}
              aria-label="Search projects"
              placeholder="Search by name, topic or tool"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") closeSearch();
              }}
            />
            {query && (
              <button
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  input.current?.focus();
                }}
              >
                <X size={18} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      <p className={shown.length ? "sr-only" : "empty-message"} role="status">
        {shown.length
          ? shown.length +
            (shown.length === 1 ? " result in " : " results in ") +
            filter
          : "No matching builds here. Try another name or filter."}
      </p>
      <div className="project-grid" id="all-builds">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <Tile key={p.id} p={p} index={i} open={() => select(p)} />
          ))}
        </AnimatePresence>
      </div>
      {shown.length > visible.length && (
        <Button
          className="show-more"
          variant="outline"
          onClick={() => setShowAll(true)}
        >
          More projects <ArrowRight size={18} />
        </Button>
      )}
      <Dialog
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) select(null);
        }}
      >
        {selected && (
          <BuildDialog
            project={selected}
            prev={shown.length > 1 ? () => step(-1) : undefined}
            next={shown.length > 1 ? () => step(1) : undefined}
          />
        )}
      </Dialog>
    </section>
  );
}
