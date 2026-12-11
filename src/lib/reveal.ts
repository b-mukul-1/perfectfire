import type { CSSProperties } from "react";

/** Stagger delay for scroll-reveal items: style={stagger(index)} */
export function stagger(index: number, step = 0.08): CSSProperties {
  return { "--d": `${(index * step).toFixed(2)}s` } as CSSProperties;
}
