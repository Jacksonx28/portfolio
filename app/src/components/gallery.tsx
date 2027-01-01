import { useEffect, useRef, useState, type Ref } from "react";
import { aimPreview } from "../lib/preview-motion";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Search,
  Github,
  X,
  PanelTopOpen,
  Archive,
  LayoutGrid,
  List,
} from "lucide-react";
import {
  projects,
  featured,
  articles,
  hackathons,
  clients,
  type Project,
} from "../data/projects";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { SectionHead, Tag } from "./section";
const groups = {
  Featured: featured,
  Hackathons: hackathons,
  Clients: clients,
  All: projects,
};
type Filter = keyof typeof groups;
const filters = Object.keys(groups) as Filter[];
const filterLinks: Record<Filter, string> = {
  Featured: "projects",
  Hackathons: "hackathons",
  Clients: "clients",
  All: "all-builds",
};
function filterForHash() {
  const hash = location.hash.slice(1);
  const direct = filters.find((f) => filterLinks[f] === hash);
  if (direct) return direct;
  if (hash.startsWith("project-")) return "All";
}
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
  const article = articles.find((a) => a.product === p.name);
  useEffect(() => {
    if (content.current) content.current.scrollTop = 0;
  }, [p]);
  return (
    <DialogContent
      className="build-dialog"
      ref={content}
      toolbar={
        <>
          <p className="eyebrow">{p.tag}</p>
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
        </>
      }
    >
      <div className="build-header" aria-live="polite">
        <DialogTitle className="dialog-title">{p.name}</DialogTitle>
        <span className="mono">{p.year}</span>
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
            <h3>What I built</h3>
            <p>{p.solution}</p>
          </div>
        </div>
        <p className="project-credit">{p.role}</p>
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
      {(p.url || p.repo || article) && (
        <div className="actions">
          {p.url && (
            <Button asChild>
              <a href={p.url} target="_blank" rel="noreferrer">
                Visit {p.name} <ArrowUpRight size={18} />
              </a>
            </Button>
          )}
          {p.repo && (
            <Button variant="outline" asChild>
              <a
                href={"https://github.com/Jacksonx28/" + p.repo}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} /> Source code
              </a>
            </Button>
          )}
          {article && (
            <a
              href={article.url}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              Read on Medium <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      )}
    </DialogContent>
  );
}
function Tile({
  p,
  index,
  open,
  compact,
  ref,
}: {
  p: Project;
  index: number;
  open: () => void;
  compact: boolean;
  ref?: Ref<HTMLElement>;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.article
      ref={ref}
      layout="position"
      id={"project-" + p.id}
      className="project-tile"
      initial={reduced ? false : { opacity: 0, y: 13 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 60px 0px" }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.28,
        ease: [0.22, 0.72, 0.32, 1],
        delay: compact ? 0 : (index % 2) * 0.045,
      }}
    >
      <button
        className="tile-image"
        onPointerMove={compact || reduced ? undefined : aimPreview}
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
              width={p.featured || p.id === "payoutlatch" ? 1348 : 1440}
              height={p.featured || p.id === "payoutlatch" ? 926 : 900}
            />
          </span>
        ) : (
          <span className="tile-glyph" aria-hidden="true">
            <Archive size={32} />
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
          <p>{p.description}</p>
        </div>
        {compact && <span className="year mono">{p.year}</span>}
        {p.url ? (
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
        ) : (
          <button
            className="external-icon"
            onClick={open}
            aria-label={"Read about " + p.name}
          >
            <ArrowRight size={20} />
          </button>
        )}
      </div>
    </motion.article>
  );
}
export function Featured() {
  const [filter, setFilter] = useState<Filter>(
    () => filterForHash() ?? "Featured",
  );
  const [query, setQuery] = useState("");
  const [searching, search] = useState(false);
  const [selected, select] = useState<Project | null>(null);
  const [compact, setCompact] = useState(false);
  const [limit, setLimit] = useState(6);
  function changeFilter(next: Filter) {
    setFilter(next);
    setLimit(6);
    window.history.replaceState(null, "", "#" + filterLinks[next]);
  }
  useEffect(() => {
    function onHash() {
      const next = filterForHash();
      if (!next) return;
      setFilter(next);
      setLimit(location.hash.startsWith("#project-") ? projects.length : 6);
      if (location.hash.startsWith("#project-")) {
        const id = location.hash.slice(9);
        window.requestAnimationFrame(() =>
          document
            .getElementById("project-" + id)
            ?.scrollIntoView({ block: "start" }),
        );
      }
      setQuery("");
      search(false);
    }
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const openSearch = useRef<HTMLButtonElement>(null);
  const priorFilter = useRef<Filter>("Featured");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (searching) input.current?.focus({ preventScroll: true });
  }, [searching]);
  function closeSearch() {
    search(false);
    setQuery("");
    changeFilter(priorFilter.current);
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
  const visible = compact || normalized ? shown : shown.slice(0, limit);
  return (
    <section
      id="projects"
      className="page-width section projects"
      data-filter={filter}
    >
      {filters.slice(1).map((f) => (
        <span
          key={f}
          className="gallery-anchor"
          id={filterLinks[f]}
          aria-hidden="true"
        />
      ))}
      <SectionHead title="Projects">
        <div className="gallery-actions">
          <button
            className="search-toggle"
            aria-label={compact ? "Show grid" : "Show list"}
            title={compact ? "Show grid" : "Show list"}
            onClick={() => {
              setLimit(6);
              setCompact((v) => !v);
            }}
          >
            {compact ? <LayoutGrid size={20} /> : <List size={22} />}
          </button>
          <button
            className="search-toggle"
            ref={openSearch}
            aria-label="Search projects"
            aria-expanded={searching}
            onClick={() => {
              if (searching) {
                closeSearch();
              } else {
                priorFilter.current = filter;
                changeFilter("All");
                search(true);
              }
            }}
          >
            {searching ? <X size={19} /> : <Search size={19} />}
          </button>
        </div>
        <div className="explorer-tools">
          <div
            className="filter-group"
            role="group"
            aria-label="Filter projects"
          >
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => {
                  if (searching) priorFilter.current = f;
                  changeFilter(f);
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
      <div className={"project-grid" + (compact ? " project-list" : "")}>
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <Tile
              key={p.id}
              p={p}
              index={i}
              compact={compact}
              open={() => select(p)}
            />
          ))}
        </AnimatePresence>
      </div>
      {filter === "Featured" && !query && (
        <button
          className="text-link see-index"
          onClick={() => {
            setCompact(true);
            changeFilter("All");
            document.getElementById("projects")?.scrollIntoView();
          }}
        >
          Browse all {projects.length} projects <ArrowRight size={18} />
        </button>
      )}
      {shown.length > visible.length && (
        <Button
          className="show-more"
          variant="outline"
          onClick={() => setLimit((n) => n + 6)}
        >
          Show {Math.min(6, shown.length - limit)} more <ArrowRight size={18} />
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
