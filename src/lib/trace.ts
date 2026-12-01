import { traceInWorker } from "./pyodideClient";

export interface TraceStep {
  line: number;
  source: string;
  locals: Record<string, unknown>;
}

export interface TraceResult {
  steps: TraceStep[];
  result: unknown;
  error: string | null;
  truncated: boolean;
}

/**
 * Runs the student's own function under sys.settrace, in the shared Pyodide
 * worker, and records the local variables at every executed line — the
 * in-browser version of the "traçage pas à pas" the course material already
 * teaches with on paper. Delegating to the worker matters here just as much
 * as for grading: tracing still calls the student's function directly, so
 * an infinite loop here would hang just as badly without the worker's
 * timeout.
 */
export async function traceFunction(
  code: string,
  functionName: string,
  args: unknown[],
): Promise<TraceResult> {
  const payload = await traceInWorker(code, functionName, args);
  const sourceLines = code.split("\n");
  const steps: TraceStep[] = payload.steps.map((step) => ({
    line: step.line,
    source: sourceLines[step.line - 1]?.trim() ?? "",
    locals: step.locals,
  }));

  return { steps, result: payload.result, error: payload.error, truncated: payload.truncated };
}
