/// <reference types="vite/client" />
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { aimPreview } from "../lib/preview-motion";
import { ArrowDown, Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { SectionHead } from "./section";

const films = [
  { id: "spendin", brand: "Spendin", title: "Amethyst", length: "0:21" },
  {
    id: "neona",
    brand: "Neona",
    title: "Interwoven",
    length: "0:17",
    ratio: "16 / 9",
  },
  { id: "prest", brand: "Prest", title: "Crystal Pulse", length: "0:22" },
  { id: "moonpay", brand: "MoonPay", title: "Cut Glass", length: "0:20" },
  { id: "gemini", brand: "Gemini", title: "Interlock", length: "0:20" },
];
type Film = (typeof films)[number];
const sheets = import.meta.glob<string>("./reels/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});
const source = (film: Film) => "./motion/" + film.id + ".mp4";
const clamp = (n: number) => Math.max(0, Math.min(1, n));

// Interpolate between scroll events without changing native scrolling.
function followScroll(read: () => number, paint: (position: number) => void) {
  let pending = 0,
    last = 0,
    position = -1;
  function tick(now: number) {
    pending = 0;
    const target = clamp(read());
    const dt = Math.min(64, now - last);
    last = now;
    if (position < 0 || Math.abs(position - target) < 0.0005) position = target;
    else position += (target - position) * (1 - Math.exp(-dt / 56));
    paint(position);
    if (position !== target) request();
  }
  function request() {
    if (!pending) pending = requestAnimationFrame(tick);
  }
  request();
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  return () => {
    window.removeEventListener("scroll", request);
    window.removeEventListener("resize", request);
    cancelAnimationFrame(pending);
  };
}

function GlassCover({ film, still }: { film: Film; still: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || still) return;
    let stop: (() => void) | undefined;
    let loading = false,
      near = false,
      disposed = false;
    const atlas = new Image();
    const start = async () => {
      if (loading || stop) return;
      if (!atlas.src) {
        loading = true;
        const size = matchMedia("(max-width: 46rem)").matches ? "-sm" : "";
        atlas.fetchPriority = "low";
        atlas.src = sheets["./reels/" + film.id + size + ".webp"];
        try {
          await atlas.decode();
        } catch {
          return;
        } // The poster remains available.
        loading = false;
        if (disposed) return;
        canvas.width = canvas.height = atlas.naturalWidth / 9;
      }
      if (!near) return;
      const side = canvas.width;
      let previous = -1;
      stop = followScroll(
        () => {
          const box = canvas.parentElement!.getBoundingClientRect();
          return (innerHeight - box.top) / (innerHeight + box.height - 70);
        },
        (p) => {
          const frame = Math.round(p * 71);
          if (previous === frame) return;
          previous = frame;
          ctx.drawImage(
            atlas,
            (frame % 9) * side,
            Math.floor(frame / 9) * side,
            side,
            side,
            0,
            0,
            side,
            side,
          );
          canvas.style.opacity = "1";
          canvas.style.transform = "translateY(" + (0.5 - p) * 12 + "%)";
        },
      );
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near) void start();
        else {
          stop?.();
          stop = undefined;
        }
      },
      { rootMargin: "320px" },
    );
    observer.observe(canvas);
    return () => {
      disposed = true;
      observer.disconnect();
      stop?.();
      canvas.removeAttribute("style");
    };
  }, [film, still]);
  return (
    <span className={"reel-cover " + film.id} aria-hidden="true">
      <span className="reel-orbit">
        <img
          alt=""
          loading="lazy"
          width="384"
          height="384"
          src={sheets["./reels/" + film.id + "-still.webp"]}
        />
        <canvas ref={ref} />
      </span>
      <span className="reel-time mono">{film.length}</span>
    </span>
  );
}

function FilmScrubber({ film, play }: { film: Film; play: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const video = ref.current!;
    const track = video.closest<HTMLElement>(".film-track")!;
    const stage = video.closest<HTMLElement>(".film-stage")!;
    let fraction = 0;
    let requested = -1;
    // Allow a single pending decoder seek. The next request uses the latest
    // scroll position, including when the visitor reverses direction.
    function seek() {
      if (!video.duration || video.seeking || video.error) return;
      const time = fraction * (video.duration - 1 / 60);
      if (Math.abs(requested - time) < 1 / 120) return;
      requested = time;
      if (Math.abs(video.currentTime - time) >= 1 / 120)
        video.currentTime = time;
    }
    video.addEventListener("loadedmetadata", seek);
    video.addEventListener("seeked", seek);
    const stop = followScroll(
      () => {
        const distance = track.offsetHeight - stage.offsetHeight;
        return (
          (stage.getBoundingClientRect().top -
            track.getBoundingClientRect().top) /
          Math.max(1, distance)
        );
      },
      (p) => {
        fraction = p;
        if (bar.current) bar.current.style.transform = "scaleX(" + p + ")";
        seek();
      },
    );
    return () => {
      stop();
      video.removeEventListener("loadedmetadata", seek);
      video.removeEventListener("seeked", seek);
    };
  }, []);
  return (
    <button
      type="button"
      className="reel-scrub"
      onClick={play}
      aria-label={"Play " + film.brand + " with sound"}
    >
      <video
        muted
        playsInline
        preload="auto"
        ref={ref}
        style={{ aspectRatio: film.ratio }}
        src={source(film)}
        onError={() => setFailed(true)}
        aria-hidden="true"
      />
      <span className="reel-play">
        <Play size={16} fill="currentColor" />
        {failed ? "Open film" : "Play with sound"}
      </span>
      <span className="reel-track">
        <span ref={bar} />
      </span>
    </button>
  );
}

export function MotionWork() {
  const [playing, setPlaying] = useState<Film | null>(null);
  const [scrub, setScrub] = useState(false);
  const [selected, setSelected] = useState(films[0]);
  const [still, setStill] = useState(true);
  const track = useRef<HTMLDivElement>(null);
  const reposition = useRef(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    function sync() {
      const quiet = reduced.matches || !!connection?.saveData;
      setStill(quiet);
      if (quiet) setScrub(false);
    }
    sync();
    reduced.addEventListener("change", sync);
    return () => reduced.removeEventListener("change", sync);
  }, []);
  useLayoutEffect(() => {
    if (!reposition.current) return;
    reposition.current = false;
    const item = track.current!;
    const stage = item.querySelector<HTMLElement>(".film-stage");
    const inset = stage ? parseFloat(getComputedStyle(stage).top) : 104;
    window.scrollBy({
      top: item.getBoundingClientRect().top - inset,
      behavior: "instant",
    });
  }, [scrub, selected]);

  return (
    <section
      className="page-width section motion-work"
      id="motion"
      aria-label="Motion design"
    >
      <div ref={track} className={scrub ? "film-track" : undefined}>
        <div className={scrub ? "film-stage" : undefined}>
          <SectionHead title="Motion">
            {!still && (
              <div
                className="filter-group"
                role="group"
                aria-label="Motion previews"
              >
                {["Logos", "Scroll films"].map((label, index) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={scrub === !!index}
                    onClick={() => {
                      if (scrub === !!index) return;
                      reposition.current = true;
                      setScrub(!!index);
                    }}
                  >
                    {scrub === !!index && <span className="filter-pill" />}
                    {label}
                  </button>
                ))}
              </div>
            )}
          </SectionHead>
          {scrub ? (
            <>
              <FilmScrubber
                key={selected.id}
                film={selected}
                play={() => setPlaying(selected)}
              />
              <div className="film-controls">
                <div role="group" aria-label="Select a film">
                  {films.map((f) => (
                    <button
                      type="button"
                      key={f.id}
                      aria-pressed={f === selected}
                      onClick={() => {
                        if (selected === f) return;
                        reposition.current = true;
                        setSelected(f);
                      }}
                    >
                      {f.brand}
                      {f === selected && (
                        <motion.span
                          className="film-marker"
                          layoutId="film-marker"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 35,
                          }}
                        />
                      )}
                    </button>
                  ))}
                </div>
                <span className="film-hint">
                  <ArrowDown size={16} /> Scroll to scrub
                </span>
              </div>
            </>
          ) : (
            <div className="reel-grid">
              {films.map((film) => (
                <button
                  key={film.id}
                  className="reel-card"
                  onPointerMove={still ? undefined : aimPreview}
                  type="button"
                  onClick={() => setPlaying(film)}
                  aria-label={
                    "Play " + film.brand + " — " + film.title + " with sound"
                  }
                >
                  <GlassCover film={film} still={still} />
                  <span className="reel-caption">
                    <span>
                      <strong>{film.brand}</strong>
                      {film.title}
                    </span>
                    <span className="reel-start">
                      <Play size={17} fill="currentColor" />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <Dialog
        open={!!playing}
        onOpenChange={(open) => {
          if (!open) setPlaying(null);
        }}
      >
        {playing && (
          <DialogContent
            className="film-dialog"
            toolbar={
              <DialogTitle>
                {playing.brand} <span>{playing.title}</span>
              </DialogTitle>
            }
          >
            <DialogDescription className="sr-only">
              A motion study of the {playing.brand} logo with music and sound
              effects.
            </DialogDescription>
            <video
              autoPlay
              controls
              playsInline
              src={source(playing)}
              style={{ aspectRatio: playing.ratio }}
              aria-label={playing.brand + " film"}
            />
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
