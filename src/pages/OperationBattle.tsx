import { Navigate, useParams } from "react-router-dom";
import { ChallengeScreen } from "../components/ChallengeScreen";
import { operationImages } from "../data/operationImages";
import { getOperation } from "../data/operations";
import { isWarUnlocked } from "../data/wars";
import { isSuperuserEmail, isUnlockAllActive } from "../lib/devUnlock";
import { useAuth } from "../lib/useAuth";
import { useProgress } from "../lib/useProgress";

export function OperationBattle() {
  const { operationId } = useParams<{ operationId: string }>();
  const operation = operationId ? getOperation(operationId) : undefined;
  const { session } = useAuth();
  const { clearedByTopic, loading } = useProgress();

  if (!operation) {
    return <Navigate to="/" replace />;
  }

  if (loading) {
    return (
      <p role="status" aria-busy="true" className="px-5 py-16 text-center font-mono text-sm text-olive-400">
        Chargement…
      </p>
    );
  }

  const allUnlocked = isUnlockAllActive() || isSuperuserEmail(session?.user?.email);
  if (!allUnlocked && !isWarUnlocked(operation, clearedByTopic)) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <img
        src={operationImages[operation.id]}
        alt=""
        className="h-48 w-full border-b border-signal-danger-strong object-cover sm:h-64"
      />
      <ChallengeScreen
        exercise={operation}
        backTo="/"
        backLabel="carte de campagne"
        submissionTopicId={operation.topicId}
      />
    </>
  );
}
