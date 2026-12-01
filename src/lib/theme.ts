export type ThemeId = "blood" | "aged" | "indigo" | "moss";

export const THEME_STORAGE_KEY = "dg-theme";
export const DEFAULT_THEME: ThemeId = "blood";
export const VALID_THEMES: readonly ThemeId[] = [
  "blood",
  "aged",
  "indigo",
  "moss",
] as const;

export interface ThemeOption {
  id: ThemeId;
  label: string;
  swatch: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  { id: "blood", label: "Blood", swatch: "#b4101c" },
  { id: "aged", label: "Aged", swatch: "#932517" },
  { id: "indigo", label: "Indigo", swatch: "#1f3fae" },
  { id: "moss", label: "Moss", swatch: "#33603b" },
];

type ThemeListener = (theme: ThemeId) => void;
const listeners = new Set<ThemeListener>();
let shiftTimer: number | null = null;

export function normalizeTheme(value: string | null | undefined): ThemeId {
  if (value && (VALID_THEMES as readonly string[]).includes(value)) {
    return value as ThemeId;
  }
  return DEFAULT_THEME;
}

export function getActiveTheme(): ThemeId {
  if (typeof document === "undefined") return DEFAULT_THEME;
  const domTheme = document.documentElement.getAttribute("data-theme");
  if (domTheme && (VALID_THEMES as readonly string[]).includes(domTheme)) {
    return domTheme as ThemeId;
  }
  try {
    return normalizeTheme(localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return DEFAULT_THEME;
  }
}

export function applyTheme(theme: ThemeId, animate = true): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const next = normalizeTheme(theme);

  if (animate) {
    if (shiftTimer !== null) {
      window.clearTimeout(shiftTimer);
    }
    root.classList.add("theme-shift");
    shiftTimer = window.setTimeout(() => {
      root.classList.remove("theme-shift");
      shiftTimer = null;
    }, 500);
  }

  root.setAttribute("data-theme", next);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Ignore storage errors in restricted contexts
  }

  for (const listener of listeners) {
    listener(next);
  }
}

export function subscribeTheme(listener: ThemeListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function parseCssHexRgb(rawValue: string): [number, number, number] {
  const cleaned = rawValue.trim();
  const hex = cleaned.startsWith("#") ? cleaned.slice(1) : "0a0a0a";
  const normalized =
    hex.length === 3 ? hex.replace(/(.)/g, "$1$1") : hex.padEnd(6, "0");
  const num = Number.parseInt(normalized.slice(0, 6), 16);
  if (Number.isNaN(num)) return [0.039, 0.039, 0.039];
  return [
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255,
  ];
}
