import type {
  GradeReportPayload,
  GradeTestCase,
  TraceResultPayload,
  WorkerRequest,
  WorkerResponse,
} from "./pyodideProtocol";

/**
 * A synchronous Python call (`pyodide.runPython`) cannot be interrupted
 * cooperatively — the only way to stop a runaway `while True: pass` is to
 * terminate the whole worker. 10s is generous for every exercise shipped
 * (the slowest verified case runs in well under 1s even accounting for
 * Pyodide being much slower than native CPython) while still failing fast
 * on a genuine infinite loop instead of freezing the tab forever.
 */
const EXECUTION_TIMEOUT_MS = 10_000;

const TIMEOUT_MESSAGE =
  "Ton code met trop de temps à s'exécuter (boucle infinie ?). Vérifie tes conditions d'arrêt et relance la mission.";

interface PendingRequest {
  resolve: (response: WorkerResponse) => void;
  reject: (error: Error) => void;
  timer: ReturnType<typeof setTimeout>;
}

let worker: Worker | null = null;
const pending = new Map<string, PendingRequest>();

function failAllPending(error: Error) {
  for (const [id, entry] of pending) {
    clearTimeout(entry.timer);
    entry.reject(error);
    pending.delete(id);
  }
}

function getWorker(): Worker {
  if (worker) return worker;

  const w = new Worker(new URL("./pyodideWorker.ts", import.meta.url), { type: "module" });
  w.onmessage = (event: MessageEvent<WorkerResponse>) => {
    const entry = pending.get(event.data.id);
    if (!entry) return;
    pending.delete(event.data.id);
    clearTimeout(entry.timer);
    entry.resolve(event.data);
  };
  w.onerror = () => {
    failAllPending(new Error("Le worker Python a rencontré une erreur inattendue."));
    w.terminate();
    worker = null;
  };
  worker = w;
  return w;
}

function send(request: WorkerRequest): Promise<WorkerResponse> {
  const w = getWorker();
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      pending.delete(request.id);
      // No cooperative way to interrupt a hung synchronous call: kill the
      // worker outright. The next request pays for a fresh Pyodide load —
      // the price of recovering from a hang instead of freezing forever.
      w.terminate();
      if (worker === w) worker = null;
      reject(new Error("TIMEOUT"));
    }, EXECUTION_TIMEOUT_MS);

    pending.set(request.id, { resolve, reject, timer });
    w.postMessage(request);
  });
}

export async function gradeInWorker(
  referenceSolution: string,
  studentCode: string,
  functionName: string,
  testCases: GradeTestCase[],
  tolerance: number,
): Promise<GradeReportPayload> {
  try {
    const response = await send({
      kind: "grade",
      id: crypto.randomUUID(),
      referenceSolution,
      studentCode,
      functionName,
      testCases,
      tolerance,
    });
    if (response.kind === "error") throw new Error(response.message);
    if (response.kind !== "grade") throw new Error("Réponse inattendue du worker Python.");
    return response.report;
  } catch (err) {
    if (err instanceof Error && err.message === "TIMEOUT") {
      return {
        results: [],
        passedCount: 0,
        totalCount: testCases.length,
        compileError: TIMEOUT_MESSAGE,
      };
    }
    throw err;
  }
}

export async function traceInWorker(
  code: string,
  functionName: string,
  args: unknown[],
): Promise<TraceResultPayload> {
  try {
    const response = await send({ kind: "trace", id: crypto.randomUUID(), code, functionName, args });
    if (response.kind === "error") throw new Error(response.message);
    if (response.kind !== "trace") throw new Error("Réponse inattendue du worker Python.");
    return response.result;
  } catch (err) {
    if (err instanceof Error && err.message === "TIMEOUT") {
      return { steps: [], result: null, error: TIMEOUT_MESSAGE, truncated: false };
    }
    throw err;
  }
}

export async function checkLoopInWorker(code: string): Promise<boolean> {
  const response = await send({ kind: "check-loop", id: crypto.randomUUID(), code });
  if (response.kind === "error") throw new Error(response.message);
  if (response.kind !== "check-loop") throw new Error("Réponse inattendue du worker Python.");
  return response.hasLoop;
}
