import { type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

const computer = new URL("../computer.webp", import.meta.url).href;

export function Spark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M24 0C27 17 30.8 20.8 48 24 31 27 27 31 24 48 21 31 17 27 0 24 17 21 21 17 24 0Z" />
    </svg>
  );
}
function Face() {
  return (
    <svg
      className="face"
      viewBox="0 0 152 108"
      fill="currentColor"
      aria-hidden="true"
    >
      <g className="pixel-face">
        <g className="eyes">
          <path d="M30 8h16v5h5v33h-5v5H30v-5h-5V13h5zM105 8h16v5h5v33h-5v5h-16v-5h-5V13h5z" />
        </g>
        <path d="M39 68h10v10h10v7h34v-7h10V68h10v14h-9v8H94v6H58v-6H48v-8h-9z" />
        <path fill="#ff96ac" d="M7 56h19v8H7zM126 56h19v8h-19z" />
      </g>
    </svg>
  );
}
export function Computer({ onOpen }: { onOpen: () => void }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 22 });
  const sy = useSpring(y, { stiffness: 160, damping: 22 });
  const tiltX = useTransform(sy, [-1, 1], [4, -4]);
  const tiltY = useTransform(sx, [-1, 1], [-5, 5]);
  const lookX = useTransform(sx, [-1, 1], ["-17%", "17%"]);
  const lookY = useTransform(sy, [-1, 1], ["-17%", "17%"]);
  function follow(event: PointerEvent<HTMLButtonElement>) {
    if (reduced || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    y.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  }
  return (
    <motion.div
      className="computer-stage"
      initial={reduced ? false : { opacity: 0, scale: 0.95, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.18, 1, 0.32, 1] }}
    >
      <Spark className="spark spark-a" />
      <Spark className="spark spark-b" />
      <Spark className="spark spark-c" />
      <button
        className="computer-trigger"
        onClick={onOpen}
        onPointerMove={follow}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
        aria-haspopup="dialog"
        aria-label="Open product lab, three interactive demos"
      >
        <motion.span
          className="computer-tilt"
          style={{ rotateX: tiltX, rotateY: tiltY }}
          whileTap={reduced ? undefined : { scale: 0.96 }}
        >
          <span className="computer-body">
            <img
              width="1254"
              height="1254"
              src={computer}
              fetchPriority="high"
              alt=""
            />
            <span className="screen">
              <motion.span
                className="face-track"
                style={{ x: lookX, y: lookY }}
              >
                <Face />
              </motion.span>
            </span>
          </span>
        </motion.span>
        <span className="lab-note" aria-hidden="true">
          Try my lab!
          <svg viewBox="0 0 98 72" fill="none">
            <path
              d="M90 8c-4 26-47 43-47 25 0-13 27-2 13 12C46 56 28 59 8 56M23 45 7 56l14 11"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>
    </motion.div>
  );
}
