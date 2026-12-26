import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, Cpu, RotateCcw } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
const products = [
  {
    name: "Caparra",
    title: "A rate moves. The interface responds.",
    description: "Move the example rate below the floor to see a top-up state.",
    url: "https://caparra.vercel.app",
  },
  {
    name: "Cuota",
    title: "Small shares. One shared goal.",
    description:
      "Add example contributions and watch the bill reach its target.",
    url: "https://getcuota.vercel.app",
  },
  {
    name: "NANDorRefund",
    title: "Clear inputs. A visible outcome.",
    description:
      "Change the delivery and acceptance inputs to explore three outcomes.",
    url: "https://nandorrefund.vercel.app",
  },
];
export function ProductLab() {
  const [mode, setMode] = useState(0);
  const [rate, setRate] = useState(100);
  const [shares, setShares] = useState(0);
  const [delivery, setDelivery] = useState(true);
  const [accepted, setAccepted] = useState(true);
  const p = products[mode];
  const outcome =
    mode === 0
      ? rate < 98
        ? "Top-up state"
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
    <div className="page-width lab-callout">
      <Dialog>
        <DialogTrigger asChild>
          <button className="lab-invite">
            <span className="lab-icon">
              <Cpu size={23} />
            </span>
            <span>
              <span className="eyebrow">LESS READING. MORE TRYING.</span>
              <strong>Good interfaces make the logic visible.</strong>
              <span className="lab-invite-sub">
                Play with three tiny product interactions.
              </span>
            </span>
            <span className="lab-launch mono">
              OPEN THE PRODUCT LAB <ArrowUpRight size={18} />
            </span>
          </button>
        </DialogTrigger>
        <DialogContent className="lab-dialog">
          <div className="eyebrow">
            <Cpu size={16} /> INTERACTIVE PRODUCT LAB
          </div>
          <DialogTitle className="dialog-title">
            Don’t just look. Try it.
          </DialogTitle>
          <DialogDescription className="dialog-description">
            Small interface sketches inspired by my products. Illustrative UI
            only — no wallets, funds, or network calls.
          </DialogDescription>
          <div className="lab-tabs" aria-label="Choose a product experiment">
            {products.map((x, i) => (
              <button
                key={x.name}
                aria-pressed={mode === i}
                onClick={() => setMode(i)}
              >
                {x.name}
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
                              backgroundColor:
                                i < shares ? "#22d472" : "#252e28",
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
                  <span className="eyebrow">INTERFACE OUTPUT</span>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={value}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.16 }}
                    >
                      <strong>{value}</strong>
                      <span className="mono">
                        {mode === 0
                          ? "ILLUSTRATIVE TOP-UP"
                          : mode === 1
                            ? "OF EXAMPLE TARGET"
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
                        width: `${mode === 0 ? Math.max(12, ((106 - rate) / 16) * 100) : mode === 1 ? shares * 25 : delivery ? (accepted ? 100 : 50) : 0}%`,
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
                Explore the actual {p.name} product <ArrowUpRight size={16} />
              </a>
              <p className="lab-fineprint mono">
                Simplified for this portfolio. Actual product rules and network
                status are documented in each app.
              </p>
            </motion.div>
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </div>
  );
}
