import { checkLoopInWorker } from "./pyodideClient";

/**
 * Static check only — never executes the student's code. Used to power the
 * "as-tu pensé à une boucle ?" nudge without running anything untrusted.
 * Still goes through the shared Pyodide worker (rather than its own
 * main-thread Pyodide instance) so the app only ever loads Pyodide once.
 */
export async function hasLoopOrComprehension(code: string): Promise<boolean> {
  return checkLoopInWorker(code);
}
