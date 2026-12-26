import type { ReactNode } from "react";
import { motion } from "motion/react";
export const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.5 },
};
export function Tag({ children }: { children: ReactNode }) {
  return <span className="tag">{children}</span>;
}
export function SectionHead({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <motion.div {...reveal} className="section-head">
      <h2>{title}</h2>
      {children}
    </motion.div>
  );
}
