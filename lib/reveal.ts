import type { CSSProperties } from "react";

/** Stagger a .reveal element's entrance by `ms` milliseconds. */
export const delay = (ms: number) => ({ "--d": ms }) as CSSProperties;
