const STORAGE_KEY = "campagne-unlock-all";

/**
 * Hidden client-side override to preview locked fronts/operations without
 * touching real progress data. Toggle with ?unlock=all / ?unlock=off on any
 * route; persists per-browser via localStorage.
 */
export function isUnlockAllActive(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(STORAGE_KEY) === "1";
}

export function applyUnlockQueryParam(): void {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const value = params.get("unlock");
  if (value === "all") {
    window.localStorage.setItem(STORAGE_KEY, "1");
  } else if (value === "off") {
    window.localStorage.removeItem(STORAGE_KEY);
  } else {
    return;
  }
  params.delete("unlock");
  const query = params.toString();
  window.history.replaceState(
    null,
    "",
    window.location.pathname + (query ? `?${query}` : ""),
  );
}
