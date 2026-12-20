// True when the build injected the static first screen into #root (scripts/inject-shell.js).
// Evaluated at import time, before React replaces that content. Then the hero must not replay
// its entrance animation: the visitor has already been looking at it.
export const hasShell = typeof document !== "undefined" && Boolean(document.getElementById("root")?.hasAttribute("data-shell"));

// Seconds since the static hero's cascade started (0 without the static first screen).
export const heroElapsed = () => (hasShell && window.__heroT ? (performance.now() - window.__heroT) / 1000 : 0);
