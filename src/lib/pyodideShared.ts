/** Shared between the main thread and the Pyodide worker — kept in its own
 * tiny file so both bundles (built under different tsconfigs/lib targets)
 * can import the exact same constant without duplicating it. */
export const PYODIDE_VERSION = "0.26.4";
export const PYODIDE_CDN_BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
