/**
 * Message shapes exchanged with the Pyodide worker. Everything here must be
 * structured-clone-safe (plain data only, no functions, no PyProxy) since it
 * crosses the Worker postMessage boundary.
 */

export interface GradeTestCase {
  description: string;
  args: unknown[];
}

export interface GradeTestResult {
  description: string;
  args: unknown[];
  expected: unknown;
  actual: unknown;
  error: string | null;
  passed: boolean;
}

export interface GradeReportPayload {
  results: GradeTestResult[];
  passedCount: number;
  totalCount: number;
  compileError: string | null;
}

export interface TraceStepPayload {
  line: number;
  locals: Record<string, unknown>;
}

export interface TraceResultPayload {
  steps: TraceStepPayload[];
  result: unknown;
  error: string | null;
  truncated: boolean;
}

export interface GradeRequest {
  kind: "grade";
  id: string;
  referenceSolution: string;
  studentCode: string;
  functionName: string;
  testCases: GradeTestCase[];
  tolerance: number;
}

export interface TraceRequest {
  kind: "trace";
  id: string;
  code: string;
  functionName: string;
  args: unknown[];
}

export interface CheckLoopRequest {
  kind: "check-loop";
  id: string;
  code: string;
}

export type WorkerRequest = GradeRequest | TraceRequest | CheckLoopRequest;

export type WorkerResponse =
  | { kind: "grade"; id: string; report: GradeReportPayload }
  | { kind: "trace"; id: string; result: TraceResultPayload }
  | { kind: "check-loop"; id: string; hasLoop: boolean }
  | { kind: "error"; id: string; message: string };
