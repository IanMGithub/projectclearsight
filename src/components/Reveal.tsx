import type { CSSProperties, ReactNode } from "react";
import { useReveal } from "../hooks/useReveal.ts";

type RevealProps = {
  as?: "div" | "section" | "li" | "article" | "p" | "ul";
  className?: string;
  delayMs?: number;
  children: ReactNode;
  style?: CSSProperties;
};

/** Progressive scroll reveal. Visible without JS; animates once when motion is allowed. */
export function Reveal({
  as: Tag = "div",
  className = "",
  delayMs = 0,
  children,
  style,
}: RevealProps) {
  const ref = useReveal<HTMLElement>({ delayMs });
  const classes = ["reveal", className].filter(Boolean).join(" ");

  return (
    <Tag ref={ref as never} className={classes} style={style}>
      {children}
    </Tag>
  );
}
