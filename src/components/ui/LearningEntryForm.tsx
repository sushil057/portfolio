import { useState, type FormEvent } from "react";

import {
  learningCategories,
  learningStatuses,
  type LearningEntry,
  type LearningStatus,
} from "../../data/learning";
import { projects } from "../../data/projects";

type LearningEntryFormProps = {
  initialEntry?: LearningEntry;
  onSubmit: (entry: Omit<LearningEntry, "id">) => void;
  onCancel: () => void;
};

function parseList(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function LearningEntryForm({
  initialEntry,
  onSubmit,
  onCancel,
}: LearningEntryFormProps) {
  const [topic, setTopic] = useState(initialEntry?.topic ?? "");
  const [category, setCategory] = useState(initialEntry?.category ?? learningCategories[0]);
  const [objective, setObjective] = useState(initialEntry?.objective ?? "");
  const [description, setDescription] = useState(initialEntry?.description ?? "");
  const [keyConcepts, setKeyConcepts] = useState(
    initialEntry?.keyConcepts.join(", ") ?? "",
  );
  const [practicalExercises, setPracticalExercises] = useState(
    initialEntry?.practicalExercises.join(", ") ?? "",
  );
  const [resources, setResources] = useState(initialEntry?.resources.join(", ") ?? "");
  const [implementationNotes, setImplementationNotes] = useState(
    initialEntry?.implementationNotes ?? "",
  );
  const [relatedProjectSlug, setRelatedProjectSlug] = useState(
    initialEntry?.relatedProjectSlug ?? "",
  );
  const [status, setStatus] = useState<LearningStatus>(
    initialEntry?.status ?? "In Progress",
  );
  const [startDate, setStartDate] = useState(initialEntry?.startDate ?? "");
  const [completionDate, setCompletionDate] = useState(initialEntry?.completionDate ?? "");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    onSubmit({
      topic,
      category,
      objective,
      description,
      keyConcepts: parseList(keyConcepts),
      practicalExercises: parseList(practicalExercises),
      resources: parseList(resources),
      implementationNotes,
      relatedProjectSlug: relatedProjectSlug || undefined,
      status,
      startDate,
      completionDate:
        status === "Completed" && completionDate
          ? completionDate
          : status === "Completed"
            ? new Date().toISOString().slice(0, 10)
            : undefined,
    });
  }

  const fieldClass =
    "mt-2 w-full rounded-sm border border-line bg-paper px-3 py-3 text-sm text-ink";

  return (
    <form
      className="border border-line bg-surface p-6 sm:p-8"
      onSubmit={handleSubmit}
      aria-label={initialEntry ? "Edit learning topic" : "Add learning topic"}
    >
      <h2 className="text-2xl font-semibold tracking-tight text-ink">
        {initialEntry ? "Edit learning topic" : "Add learning topic"}
      </h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <label className="text-sm font-medium text-ink">
          Topic name
          <input
            className={fieldClass}
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            required
          />
        </label>
        <label className="text-sm font-medium text-ink">
          Category
          <select
            className={fieldClass}
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as (typeof learningCategories)[number])
            }
          >
            {learningCategories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-ink md:col-span-2">
          Learning objective
          <input
            className={fieldClass}
            value={objective}
            onChange={(event) => setObjective(event.target.value)}
            required
          />
        </label>
        <label className="text-sm font-medium text-ink md:col-span-2">
          Description
          <textarea
            className={fieldClass}
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
          />
        </label>
        <label className="text-sm font-medium text-ink">
          Key concepts
          <input
            className={fieldClass}
            value={keyConcepts}
            onChange={(event) => setKeyConcepts(event.target.value)}
            placeholder="Comma-separated"
          />
        </label>
        <label className="text-sm font-medium text-ink">
          Practical exercises
          <input
            className={fieldClass}
            value={practicalExercises}
            onChange={(event) => setPracticalExercises(event.target.value)}
            placeholder="Comma-separated"
          />
        </label>
        <label className="text-sm font-medium text-ink">
          Resources
          <input
            className={fieldClass}
            value={resources}
            onChange={(event) => setResources(event.target.value)}
            placeholder="Comma-separated"
          />
        </label>
        <label className="text-sm font-medium text-ink">
          Related project
          <select
            className={fieldClass}
            value={relatedProjectSlug}
            onChange={(event) => setRelatedProjectSlug(event.target.value)}
          >
            <option value="">No related project</option>
            {projects.map((project) => (
              <option key={project.slug} value={project.slug}>
                {project.title}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-ink md:col-span-2">
          Implementation notes
          <textarea
            className={fieldClass}
            rows={3}
            value={implementationNotes}
            onChange={(event) => setImplementationNotes(event.target.value)}
          />
        </label>
        <label className="text-sm font-medium text-ink">
          Status
          <select
            className={fieldClass}
            value={status}
            onChange={(event) => setStatus(event.target.value as LearningStatus)}
          >
            {learningStatuses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-ink">
          Start date
          <input
            className={fieldClass}
            type="date"
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
          />
        </label>
        {status === "Completed" ? (
          <label className="text-sm font-medium text-ink">
            Completion date
            <input
              className={fieldClass}
              type="date"
              value={completionDate}
              onChange={(event) => setCompletionDate(event.target.value)}
            />
          </label>
        ) : null}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-sm border border-accent bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-dark"
        >
          {initialEntry ? "Save changes" : "Add topic"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-sm border border-line px-5 py-3 text-sm font-medium text-ink hover:bg-paper"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
