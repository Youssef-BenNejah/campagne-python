const STORAGE_KEY = "campagne-unlock-all";

/**
 * Accounts that always see every front/operation unlocked, regardless of
 * real progress — a standing demo/review account instead of a per-browser
 * toggle, so it works from any device after a normal login. Matched against
 * the synthetic email nameToEmail() derives from the login name.
 */
const SUPERUSER_EMAILS = ["demo@campagne.local"];

export function isSuperuserEmail(email: string | null | undefined): boolean {
  return !!email && SUPERUSER_EMAILS.includes(email.toLowerCase());
}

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
