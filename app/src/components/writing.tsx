import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  Check,
  Link2,
  Share2,
} from "lucide-react";
import { articles, type Article } from "../data/projects";
import { SectionHead, reveal } from "./section";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { copyText, CopyField } from "./copy";

// Keep existing visitors' saves and ignore posts that have left the portfolio.
const bookmarksKey = "ij-reading-list";
const shelves = ["Medium", "X Thread", "Saved"] as const;
type Shelf = (typeof shelves)[number];

function readSaved() {
  try {
    const urls: unknown = JSON.parse(
      localStorage.getItem(bookmarksKey) ?? "[]",
    );
    if (Array.isArray(urls))
      return articles.filter((a) => urls.includes(a.url)).map((a) => a.url);
  } catch {
    /* Visitors can still save links for this session. */
  }
  return [];
}

function ShareArticle({ article }: { article: Article }) {
  const [state, setState] = useState<
    "idle" | "copied" | "manual" | "unavailable"
  >("idle");
  const { title, url } = article;
  async function share() {
    try {
      await navigator.share({ title, url });
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setState("unavailable");
    }
  }
  return (
    <DialogContent className="share-dialog">
      <DialogTitle className="dialog-title">
        Share {article.platform === "Medium" ? "article" : "thread"}
      </DialogTitle>
      <DialogDescription className="dialog-description">
        {title}
      </DialogDescription>
      <div className="actions">
        <Button
          onClick={async () =>
            setState((await copyText(url)) ? "copied" : "manual")
          }
        >
          {state === "copied" ? <Check size={18} /> : <Link2 size={18} />}
          {state === "copied" ? "Link copied" : "Copy link"}
        </Button>
        {typeof navigator.share === "function" && (
          <Button variant="outline" onClick={share}>
            <Share2 size={17} />
            Share via…
          </Button>
        )}
      </div>
      <div role="status">
        {state === "copied" && (
          <span className="sr-only">Link copied to clipboard.</span>
        )}
        {state === "unavailable" && (
          <p>Sharing is unavailable in this browser. Copy the link instead.</p>
        )}
        {state === "manual" && <CopyField value={url} label="Article link" />}
      </div>
    </DialogContent>
  );
}

export function Writing() {
  const [shelf, setShelf] = useState<Shelf>("Medium");
  const [saved, setSaved] = useState<string[]>(readSaved);
  const [temporary, setTemporary] = useState(false);
  const [sharing, setSharing] = useState<Article | null>(null);
  const [message, setMessage] = useState("");
  const timeout = useRef<number | undefined>(undefined);
  const savedTab = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === bookmarksKey || event.key === null)
        setSaved(readSaved());
    };
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.clearTimeout(timeout.current);
    };
  }, []);
  function toggle(url: string) {
    const removing = saved.includes(url);
    const next = removing ? saved.filter((s) => s !== url) : [...saved, url];
    setSaved(next);
    let persistent = true;
    try {
      localStorage.setItem(bookmarksKey, JSON.stringify(next));
    } catch {
      persistent = false;
    }
    setTemporary(!persistent);
    window.clearTimeout(timeout.current);
    setMessage(
      removing
        ? "Removed from Saved"
        : persistent
          ? "Saved in this browser"
          : "Saved for this visit",
    );
    timeout.current = window.setTimeout(() => setMessage(""), 2200);
    if (shelf === "Saved") savedTab.current?.focus({ preventScroll: true });
  }
  const visible = articles.filter((a) =>
    shelf === "Saved" ? saved.includes(a.url) : a.platform === shelf,
  );

  return (
    <section id="writing" className="page-width section">
      <SectionHead title="Writing">
        <div className="filter-group" role="group" aria-label="Filter writing">
          {shelves.map((label) => (
            <button
              key={label}
              aria-pressed={shelf === label}
              ref={label === "Saved" ? savedTab : undefined}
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
      <div className="stories">
        {visible.map((article, i) => {
          const active = saved.includes(article.url);
          const Icon = active ? BookmarkCheck : Bookmark;
          return (
            <motion.article
              className="story"
              key={article.url}
              {...reveal}
              transition={{ duration: 0.27, delay: i * 0.035 }}
            >
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="story-link"
              >
                <span className="mono">
                  {article.platform}
                  {article.product && (
                    <span className="story-product"> · {article.product}</span>
                  )}
                </span>
                <h3>{article.title}</h3>
                <ArrowUpRight size={21} aria-hidden />
              </a>
              <div className="story-actions">
                <button
                  aria-label={"Share " + article.title}
                  aria-haspopup="dialog"
                  onClick={() => setSharing(article)}
                >
                  <Share2 size={17} aria-hidden />
                  Share
                </button>
                <button
                  aria-label={
                    (active ? "Remove bookmark for " : "Save ") + article.title
                  }
                  aria-pressed={active}
                  onClick={() => toggle(article.url)}
                  title={active ? "Remove from Saved" : "Save to this browser"}
                >
                  <Icon size={18} aria-hidden />
                  {active ? "Saved" : "Save"}
                </button>
              </div>
            </motion.article>
          );
        })}
        {!visible.length && (
          <p className="shelf-empty">
            Choose Save on an article or thread to keep it here in this browser.
          </p>
        )}
      </div>
      {temporary && (
        <p>
          Browser storage is unavailable. Changes will only last until you
          refresh.
        </p>
      )}
      {shelf === "Medium" && (
        <a
          className="text-link reading-profile"
          href="https://medium.com/@Jacksonnn"
          target="_blank"
          rel="noopener noreferrer"
        >
          More on Medium <ArrowUpRight size={17} aria-hidden />
        </a>
      )}
      <div role="status" className="save-status">
        {message && (
          <span>
            <Check size={16} aria-hidden />
            {message}
          </span>
        )}
      </div>
      <Dialog
        open={!!sharing}
        onOpenChange={(open) => {
          if (!open) setSharing(null);
        }}
      >
        {sharing && <ShareArticle article={sharing} />}
      </Dialog>
    </section>
  );
}
