import type { ReactNode } from "react";
import { motion } from "motion/react";
export const reveal = {
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px 85px 0px" },
  transition: { duration: 0.34 },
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
