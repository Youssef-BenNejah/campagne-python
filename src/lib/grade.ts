import { buildTestCases, type Exercise } from "../data/exercises/types";
import { gradeInWorker } from "./pyodideClient";

export interface TestResult {
  description: string;
  args: unknown[];
  expected: unknown;
  actual: unknown;
  error: string | null;
  passed: boolean;
}

export interface GradeReport {
  results: TestResult[];
  passedCount: number;
  totalCount: number;
  compileError: string | null;
}

/**
 * Runs the student's function and the reference solution against every test
 * case, in a dedicated Pyodide worker (never the main thread): a `while
 * True: pass` in student code blocks only that worker, which the client
 * terminates on a timeout instead of freezing the UI. Separate namespaces
 * matter there too: several reference solutions define helper functions
 * (pgcd, est_premier, somme_diviseurs...) — sharing one global namespace
 * would let a student's code "pass" by silently reusing a helper the
 * reference left behind instead of writing its own. Test cases are rebuilt
 * (fixed + freshly randomized) on every call, so retrying a battle never
 * grades against the same numbers.
 */
export async function gradeSubmission(
  exercise: Exercise,
  studentCode: string,
): Promise<GradeReport> {
  const testCases = buildTestCases(exercise);
  const tolerance = exercise.tolerance ?? 1e-9;
  return gradeInWorker(
    exercise.referenceSolution,
    studentCode,
    exercise.functionName,
    testCases,
    tolerance,
  );
}
