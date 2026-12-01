/// <reference lib="webworker" />

// Runs entirely in a dedicated Worker, never on the main thread: a student's
// `while True: pass` blocks only this worker, and the client (pyodideClient
// .ts) can terminate it outright on a timeout without ever freezing the UI.
// Module worker on purpose (Vite's dev server serves every file as native
// ESM, including this one, so a classic worker can't even load it there) —
// which means Pyodide must be loaded via its ESM build (pyodide.mjs) and a
// dynamic import() instead of the classic UMD build + importScripts.

import { PYODIDE_CDN_BASE } from "./pyodideShared";
import type {
  GradeRequest,
  GradeTestResult,
  TraceRequest,
  CheckLoopRequest,
  WorkerRequest,
  WorkerResponse,
} from "./pyodideProtocol";

interface PyNamespace {
  get: (name: string) => unknown;
  set: (name: string, value: unknown) => void;
  destroy: () => void;
}

interface PyodideInterface {
  runPython: (code: string, options?: { globals: unknown }) => unknown;
}

let pyodidePromise: Promise<PyodideInterface> | null = null;

function getPyodide(): Promise<PyodideInterface> {
  if (!pyodidePromise) {
    pyodidePromise = import(/* @vite-ignore */ `${PYODIDE_CDN_BASE}pyodide.mjs`).then(
      (mod: { loadPyodide: (options: { indexURL: string }) => Promise<PyodideInterface> }) =>
        mod.loadPyodide({ indexURL: PYODIDE_CDN_BASE }),
    );
  }
  return pyodidePromise;
}

function toJs(value: unknown): unknown {
  if (value && typeof (value as { toJs?: unknown }).toJs === "function") {
    return (value as { toJs: () => unknown }).toJs();
  }
  return value;
}

function deepEqual(a: unknown, b: unknown, tolerance: number): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((v, i) => deepEqual(v, b[i], tolerance));
  }
  if (typeof a === "number" && typeof b === "number") {
    return Math.abs(a - b) < tolerance;
  }
  return false;
}

/**
 * Calls `functionName(*json.loads(argsJson))` inside the given namespace.
 * Routing args through JSON (instead of pyodide.globals.set) matters: a
 * plain JS object passed that way becomes an opaque proxy, not a Python
 * dict, so any record-style exercise would fail with "not subscriptable".
 */
function callInNamespace(
  pyodide: PyodideInterface,
  namespace: PyNamespace,
  functionName: string,
  argsJson: string,
): unknown {
  namespace.set("__args_json", argsJson);
  return pyodide.runPython(
    `import json as __json\n__result = ${functionName}(*__json.loads(__args_json))\n__result`,
    { globals: namespace },
  );
}

async function handleGrade(req: GradeRequest): Promise<WorkerResponse> {
  const pyodide = await getPyodide();
  const referenceNs = pyodide.runPython("{}") as PyNamespace;
  const studentNs = pyodide.runPython("{}") as PyNamespace;

  try {
    pyodide.runPython(req.referenceSolution, { globals: referenceNs });

    try {
      pyodide.runPython(req.studentCode, { globals: studentNs });
    } catch (err) {
      return {
        kind: "grade",
        id: req.id,
        report: {
          results: [],
          passedCount: 0,
          totalCount: req.testCases.length,
          compileError: err instanceof Error ? err.message : String(err),
        },
      };
    }

    if (studentNs.get(req.functionName) === undefined) {
      return {
        kind: "grade",
        id: req.id,
        report: {
          results: [],
          passedCount: 0,
          totalCount: req.testCases.length,
          compileError: `La fonction "${req.functionName}" n'a pas été trouvée. Vérifie son nom.`,
        },
      };
    }

    const results: GradeTestResult[] = [];
    for (const testCase of req.testCases) {
      const argsJson = JSON.stringify(testCase.args);
      let expected: unknown = null;
      let actual: unknown = null;
      let error: string | null = null;

      try {
        expected = toJs(callInNamespace(pyodide, referenceNs, req.functionName, argsJson));
      } catch (err) {
        error = `Référence invalide : ${err instanceof Error ? err.message : String(err)}`;
      }

      try {
        actual = toJs(callInNamespace(pyodide, studentNs, req.functionName, argsJson));
      } catch (err) {
        error = err instanceof Error ? err.message : String(err);
      }

      results.push({
        description: testCase.description,
        args: testCase.args,
        expected,
        actual,
        error,
        passed: error === null && deepEqual(actual, expected, req.tolerance),
      });
    }

    return {
      kind: "grade",
      id: req.id,
      report: {
        results,
        passedCount: results.filter((r) => r.passed).length,
        totalCount: results.length,
        compileError: null,
      },
    };
  } finally {
    referenceNs.destroy();
    studentNs.destroy();
  }
}

const TRACE_SCRIPT = `
import sys, json

def __safe(v):
    try:
        json.dumps(v)
        return v
    except Exception:
        return repr(v)

__steps = []
__truncated = [False]

def __tracer(frame, event, arg):
    if event == "line" and frame.f_code.co_name == __target_name:
        if len(__steps) >= __max_steps:
            __truncated[0] = True
            sys.settrace(None)
            return None
        snapshot = {
            k: __safe(v)
            for k, v in frame.f_locals.items()
            if not k.startswith("__")
        }
        __steps.append({"line": frame.f_lineno, "locals": snapshot})
    return __tracer

__error = None
__result = None
__args = json.loads(__args_json)
sys.settrace(__tracer)
try:
    __result = globals()[__target_name](*__args)
except Exception as e:
    __error = str(e)
finally:
    sys.settrace(None)

json.dumps({
    "steps": __steps,
    "result": __safe(__result),
    "error": __error,
    "truncated": __truncated[0],
})
`;

async function handleTrace(req: TraceRequest): Promise<WorkerResponse> {
  const pyodide = await getPyodide();
  const ns = pyodide.runPython("{}") as PyNamespace;

  try {
    try {
      pyodide.runPython(req.code, { globals: ns });
    } catch (err) {
      return {
        kind: "trace",
        id: req.id,
        result: {
          steps: [],
          result: null,
          error: err instanceof Error ? err.message : String(err),
          truncated: false,
        },
      };
    }

    if (ns.get(req.functionName) === undefined) {
      return {
        kind: "trace",
        id: req.id,
        result: {
          steps: [],
          result: null,
          error: `La fonction "${req.functionName}" n'a pas été trouvée.`,
          truncated: false,
        },
      };
    }

    ns.set("__args_json", JSON.stringify(req.args));
    ns.set("__target_name", req.functionName);
    ns.set("__max_steps", 200);

    const resultJson = pyodide.runPython(TRACE_SCRIPT, { globals: ns }) as string;
    const parsed = JSON.parse(resultJson) as {
      steps: { line: number; locals: Record<string, unknown> }[];
      result: unknown;
      error: string | null;
      truncated: boolean;
    };

    return { kind: "trace", id: req.id, result: parsed };
  } finally {
    ns.destroy();
  }
}

async function handleCheckLoop(req: CheckLoopRequest): Promise<WorkerResponse> {
  const pyodide = await getPyodide();
  const ns = pyodide.runPython("{}") as PyNamespace;
  try {
    ns.set("__code", req.code);
    const result = pyodide.runPython(
      `
import ast
try:
    __tree = ast.parse(__code)
    __has_loop = any(
        isinstance(n, (ast.For, ast.While, ast.comprehension))
        for n in ast.walk(__tree)
    )
except SyntaxError:
    __has_loop = True
__has_loop
`,
      { globals: ns },
    );
    return { kind: "check-loop", id: req.id, hasLoop: Boolean(result) };
  } finally {
    ns.destroy();
  }
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const req = event.data;
  try {
    let response: WorkerResponse;
    if (req.kind === "grade") {
      response = await handleGrade(req);
    } else if (req.kind === "trace") {
      response = await handleTrace(req);
    } else {
      response = await handleCheckLoop(req);
    }
    self.postMessage(response);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    self.postMessage({ kind: "error", id: req.id, message } satisfies WorkerResponse);
  }
};
