import { Link } from "react-router-dom";

import { learningStatuses, type LearningEntry, type LearningStatus } from "../../data/learning";
import { getProjectBySlug } from "../../data/projects";

type LearningEntryCardProps = {
  entry: LearningEntry;
  onEdit: (entry: LearningEntry) => void;
  onDelete: (entry: LearningEntry) => void;
  onStatusChange: (id: string, status: LearningStatus) => void;
};

export function LearningEntryCard({
  entry,
  onEdit,
  onDelete,
  onStatusChange,
}: LearningEntryCardProps) {
  const relatedProject = entry.relatedProjectSlug
    ? getProjectBySlug(entry.relatedProjectSlug)
    : undefined;

  return (
    <article className="border border-line bg-surface p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
            {entry.category}
          </p>
          <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">{entry.topic}</h3>
        </div>
        <label className="text-xs text-muted">
          Status
          <select
            className="ml-2 rounded-sm border border-line bg-paper px-2 py-2 text-sm text-ink"
            value={entry.status}
            onChange={(event) =>
              onStatusChange(entry.id, event.target.value as LearningStatus)
            }
          >
            {learningStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-5 text-sm font-medium text-ink">{entry.objective}</p>
      <p className="mt-2 text-sm leading-6 text-muted">{entry.description}</p>

      {entry.keyConcepts.length ? (
        <div className="mt-5">
          <p className="text-xs font-semibold text-ink">Key concepts</p>
          <p className="mt-2 text-sm leading-6 text-muted">{entry.keyConcepts.join(" · ")}</p>
        </div>
      ) : null}

      {entry.practicalExercises.length ? (
        <div className="mt-4">
          <p className="text-xs font-semibold text-ink">Practical exercises</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            {entry.practicalExercises.join(" · ")}
          </p>
        </div>
      ) : null}

      {entry.implementationNotes ? (
        <div className="mt-4">
          <p className="text-xs font-semibold text-ink">Implementation notes</p>
          <p className="mt-2 text-sm leading-6 text-muted">{entry.implementationNotes}</p>
        </div>
      ) : null}

      {entry.resources.length ? (
        <div className="mt-4">
          <p className="text-xs font-semibold text-ink">Resources</p>
          <p className="mt-2 text-sm leading-6 text-muted">{entry.resources.join(" · ")}</p>
        </div>
      ) : null}

      {relatedProject ? (
        <Link
          to={`/projects/${relatedProject.slug}`}
          className="mt-5 inline-block text-sm font-medium text-accent hover:text-accent-dark"
        >
          Related project: {relatedProject.title}
        </Link>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
        <button
          type="button"
          onClick={() => onEdit(entry)}
          className="text-sm font-medium text-ink hover:text-accent"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(entry)}
          className="text-sm font-medium text-muted hover:text-ink"
        >
          Delete
        </button>
      </div>
    </article>
  );
}
