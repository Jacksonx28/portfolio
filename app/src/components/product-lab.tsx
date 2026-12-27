import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, Cpu, RotateCcw } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
const products = [
  {
    name: "Caparra",
    title: "What if the exchange rate drops?",
    description:
      "Drop the rate below ₦98 and watch the pool cover the difference.",
    url: "https://caparra.vercel.app",
  },
  {
    name: "Cuota",
    title: "Split a bill four ways.",
    description: "Add a share for each person until the group covers the bill.",
    url: "https://getcuota.vercel.app",
  },
  {
    name: "NANDorRefund",
    title: "Who gets paid?",
    description:
      "Toggle delivery and acceptance to try a release, split or refund.",
    url: "https://nandorrefund.vercel.app",
  },
];
export function ProductLab({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (value: boolean) => void;
}) {
  const [mode, setMode] = useState(0);
  const [rate, setRate] = useState(100);
  const [shares, setShares] = useState(0);
  const [delivery, setDelivery] = useState(true);
  const [accepted, setAccepted] = useState(true);
  const p = products[mode];
  const outcome =
    mode === 0
      ? rate < 98
        ? "Below the floor"
        : "Within the band"
      : mode === 1
        ? shares >= 4
          ? "Target reached"
          : "Collecting shares"
        : delivery
          ? accepted
            ? "Release"
            : "Split"
          : "Refund";
  const value =
    mode === 0
      ? `₦${Math.max(98 - rate, 0).toLocaleString()}`
      : mode === 1
        ? `${Math.min(shares, 4) * 25}%`
        : delivery
          ? accepted
            ? "100 / 0"
            : "50 / 50"
          : "0 / 100";
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="lab-dialog"
        data-mode={mode}
        toolbar={
          <div className="eyebrow">
            <Cpu size={16} /> PRODUCT LAB
          </div>
        }
      >
        <DialogTitle className="dialog-title">Try a product.</DialogTitle>
        <DialogDescription className="dialog-description">
          Three interactive demos. All amounts are examples.
        </DialogDescription>
        <div
          className="lab-tabs"
          role="group"
          aria-label="Choose a product experiment"
        >
          {products.map((x, i) => (
            <button
              key={x.name}
              aria-pressed={mode === i}
              onClick={() => setMode(i)}
            >
              {mode === i && (
                <motion.span className="filter-pill" layoutId="lab-pill" />
              )}
              <span>{x.name}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="lab-title">{p.title}</h3>
            <p className="lab-description">{p.description}</p>
            <div className="lab-workspace">
              <div className="lab-controls">
                {mode === 0 ? (
                  <>
                    <label htmlFor="demo-rate">
                      Example rate <span>₦{rate}</span>
                    </label>
                    <input
                      id="demo-rate"
                      type="range"
                      min="90"
                      max="106"
                      value={rate}
                      onChange={(e) => setRate(Number(e.target.value))}
                    />
                    <div className="lab-scale mono">
                      <span>₦90</span>
                      <span>Floor: ₦98</span>
                      <span>₦106</span>
                    </div>
                    <div className="lab-rule mono">
                      quote = ₦100
                      <br />
                      band = 2%
                      <br />
                      top_up = max(98 − rate, 0)
                    </div>
                  </>
                ) : mode === 1 ? (
                  <>
                    <div className="lab-people">
                      {Array.from({ length: 4 }, (_, i) => (
                        <motion.span
                          key={i}
                          animate={{
                            backgroundColor: i < shares ? "#6841dc" : "#ffffff",
                            color: i < shares ? "#ffffff" : "#453264",
                            scale: i < shares ? 1.05 : 1,
                          }}
                        >
                          {i < shares ? (
                            <Check size={19} />
                          ) : (
                            String(i + 1).padStart(2, "0")
                          )}
                        </motion.span>
                      ))}
                    </div>
                    <Button
                      onClick={() => setShares((s) => Math.min(s + 1, 4))}
                      disabled={shares >= 4}
                    >
                      {shares >= 4
                        ? "All shares accounted for"
                        : "Add a 25% share"}
                      <ArrowRight size={16} />
                    </Button>
                    <button
                      className="lab-reset mono"
                      onClick={() => setShares(0)}
                    >
                      <RotateCcw size={12} /> Reset the bill
                    </button>
                  </>
                ) : (
                  <>
                    <label className="lab-toggle">
                      <span>Valid delivery recorded</span>
                      <input
                        type="checkbox"
                        checked={delivery}
                        onChange={(e) => setDelivery(e.target.checked)}
                      />
                      <span className="switch-track" aria-hidden="true" />
                    </label>
                    <label className="lab-toggle">
                      <span>Client acceptance recorded</span>
                      <input
                        type="checkbox"
                        checked={accepted}
                        onChange={(e) => setAccepted(e.target.checked)}
                      />
                      <span className="switch-track" aria-hidden="true" />
                    </label>
                    <div className="lab-rule mono">
                      delivery → acceptance → outcome
                      <br />
                      Freelancer / client shares shown
                    </div>
                  </>
                )}
              </div>
              <div className="lab-output" aria-live="polite">
                <span className="eyebrow">RESULT</span>
                <AnimatePresence initial={false}>
                  <motion.div
                    key={value}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <strong>{value}</strong>
                    <span className="mono">
                      {mode === 0
                        ? "POOL TOP-UP"
                        : mode === 1
                          ? "OF THE BILL"
                          : "FREELANCER / CLIENT"}
                    </span>
                  </motion.div>
                </AnimatePresence>
                <span className="lab-outcome">
                  <span className="status-dot" />
                  {outcome}
                </span>
                <div className="lab-meter">
                  <motion.div
                    animate={{
                      width: `${mode === 0 ? Math.max(0, ((98 - rate) / 8) * 100) : mode === 1 ? shares * 25 : delivery ? (accepted ? 100 : 50) : 0}%`,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 170,
                      damping: 22,
                    }}
                  />
                </div>
              </div>
            </div>
            <a
              className="text-link"
              href={p.url}
              target="_blank"
              rel="noreferrer"
            >
              Open {p.name} <ArrowUpRight size={16} />
            </a>
            <p className="lab-fineprint mono">
              These demos use simplified rules. No money moves.
            </p>
          </motion.div>
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
