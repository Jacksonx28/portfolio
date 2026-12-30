/// <reference types="vite/client" />
import { useEffect, useRef } from "react";

// Baked highlights and refraction, in 6 × 4 transparent WebP sheets.
// Vite fingerprints each sheet and keeps both sizes out of the JS bundle.
const sheets = import.meta.glob<string>("./glass/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});
const columns = 6;
const perSheet = 24;
const count = 4;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

function ease(from: number, to: number, value: number) {
  const x = clamp((value - from) / (to - from));
  return x * x * (3 - 2 * x);
}

function loadSheet(src: string) {
  const image = new Image();
  image.decoding = "async";
  image.fetchPriority = "low";
  image.src = src;
  return image.decode().then(() => image);
}

export function GlassSignature() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const button = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !button || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const compact = matchMedia("(max-width: 46rem)");
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean };
      }
    ).connection;
    if (connection?.saveData) return;
    let generation = 0;
    let request = 0;
    let previous = -1;
    let current = -1;
    let lastTime = 0;
    let visible = false;
    let images: HTMLImageElement[] = [];

    function schedule() {
      if (!request && images.length && visible)
        request = requestAnimationFrame(paint);
    }

    // Use the button's untransformed box as a scroll ruler. The emergence
    // begins once the display is visible, including on stacked mobile layouts.
    function paint(time: number) {
      request = 0;
      if (!visible || !images.length || !button || !canvas || !ctx) return;
      const rect = button.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const start = Math.min(center + window.scrollY - 12, innerHeight * 0.76);
      const target = clamp((start - center) / Math.max(1, start - 52));
      const dt = Math.min(80, time - lastTime);
      lastTime = time;
      if (current < 0 || Math.abs(current - target) < 0.0008) current = target;
      else current += (target - current) * (1 - Math.exp(-dt / 48));

      const frame = Math.round(current * (perSheet * count - 1));
      if (frame !== previous) {
        const sheet = images[Math.floor(frame / perSheet)];
        const cell = sheet.width / columns;
        const col = frame % columns;
        const row = Math.floor((frame % perSheet) / columns);
        ctx.clearRect(0, 0, cell, cell);
        ctx.drawImage(
          sheet,
          col * cell,
          row * cell,
          cell,
          cell,
          0,
          0,
          cell,
          cell,
        );
        previous = frame;
      }

      const lift = ease(0.09, 0.46, current);
      const scale = 0.29 + 0.77 * lift - 0.19 * ease(0.62, 1, current);
      const y = -21 + 25 * lift + 10 * ease(0.48, 1, current);
      canvas.style.transform = `translate(${-6 * (1 - lift)}%, ${y}%) scale(${scale})`;
      canvas.style.opacity = String(ease(0.055, 0.157, current));
      button.style.setProperty("--smile", String(1 - ease(0, 0.085, current)));
      button.style.setProperty("--crt", String(1 - ease(0.14, 0.34, current)));
      button.style.setProperty("--note", String(1 - ease(0.01, 0.18, current)));
      button.style.setProperty("--ground", String(1 - 0.63 * lift));
      if (current !== target) schedule();
    }

    function reset() {
      generation++;
      cancelAnimationFrame(request);
      images = [];
      current = previous = -1;
      request = 0;
      canvas?.removeAttribute("style");
      for (const property of ["--smile", "--crt", "--note", "--ground"])
        button?.style.removeProperty(property);
    }
    async function prepare() {
      reset();
      if (reduced.matches) return;
      const token = generation;
      const suffix = compact.matches ? "-small" : "";
      try {
        const ready = await Promise.all(
          Array.from({ length: count }, (_, i) =>
            loadSheet(sheets[`./glass/turn${i}${suffix}.webp`]),
          ),
        );
        if (generation !== token || !canvas) return;
        canvas.width = canvas.height = ready[0].width / columns;
        images = ready;
        schedule();
      } catch {
        // Never obscure the existing, functional computer on a failed load.
        if (generation === token) reset();
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          current = -1;
          schedule();
        }
      },
      { rootMargin: "120px" },
    );
    observer.observe(button);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    compact.addEventListener("change", prepare);
    reduced.addEventListener("change", prepare);
    prepare();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      compact.removeEventListener("change", prepare);
      reduced.removeEventListener("change", prepare);
      reset();
    };
  }, []);
  return <canvas ref={ref} className="glass-signature" aria-hidden="true" />;
}
