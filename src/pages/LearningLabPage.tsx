import { useMemo, useState } from "react";

import {
  learningCategories,
  learningStatuses,
  type LearningEntry,
  type LearningStatus,
} from "../data/learning";
import { getProjectBySlug } from "../data/projects";
import { useLearningEntries } from "../hooks/useLearningEntries";
import { usePageMetadata } from "../hooks/usePageMetadata";
import { LearningEntryCard } from "../components/ui/LearningEntryCard";
import { LearningEntryForm } from "../components/ui/LearningEntryForm";
import { PageHeading } from "../components/ui/PageHeading";
import { SectionHeading } from "../components/ui/SectionHeading";

export function LearningLabPage() {
  usePageMetadata({
    title: "Learning Lab",
    description:
      "A browser-local public learning journal for quality assurance, automation, API testing, performance, web development, and local SEO.",
  });

  const { entries, storageError, addEntry, updateEntry, deleteEntry, updateStatus } =
    useLearningEntries();
  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<LearningEntry | undefined>();

  const filteredEntries = useMemo(
    () =>
      entries.filter(
        (entry) =>
          (categoryFilter === "All categories" || entry.category === categoryFilter) &&
          (statusFilter === "All statuses" || entry.status === statusFilter),
      ),
    [entries, categoryFilter, statusFilter],
  );

  const completedEntries = entries.filter((entry) => entry.status === "Completed");
  const inProgressEntries = entries.filter((entry) => entry.status === "In Progress");
  const plannedEntries = entries.filter((entry) => entry.status === "Planned");
  const completionPercentage = entries.length
    ? Math.round((completedEntries.length / entries.length) * 100)
    : 0;

  const relatedProjects = Array.from(
    new Set(entries.map((entry) => entry.relatedProjectSlug).filter(Boolean)),
  )
    .map((slug) => getProjectBySlug(slug as string))
    .filter((project) => project !== undefined);

  function openAddForm() {
    setEditingEntry(undefined);
    setIsFormOpen(true);
  }

  function openEditForm(entry: LearningEntry) {
    setEditingEntry(entry);
    setIsFormOpen(true);
  }

  function handleSubmit(entry: Omit<LearningEntry, "id">) {
    if (editingEntry) {
      updateEntry({ ...entry, id: editingEntry.id });
    } else {
      addEntry(entry);
    }
    setIsFormOpen(false);
    setEditingEntry(undefined);
  }

  function handleDelete(entry: LearningEntry) {
    if (window.confirm(`Delete "${entry.topic}"?`)) {
      deleteEntry(entry.id);
    }
  }

  function handleStatusChange(id: string, status: LearningStatus) {
    updateStatus(id, status);
  }

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <PageHeading
            eyebrow="Learning Lab"
            title="A public journal for focused learning"
            description="Track learning topics, practical exercises, implementation notes, and related projects."
          />
          <div className="mt-8 rounded-sm border border-line bg-surface p-5 text-sm leading-6 text-muted">
            Progress is stored locally in this browser and is not automatically synchronized
            across devices.
          </div>
          {storageError ? (
            <p className="mt-4 border border-line bg-surface p-4 text-sm text-muted" role="alert">
              {storageError}
            </p>
          ) : null}
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Progress overview"
              title={`${completionPercentage}% complete`}
              description={`${completedEntries.length} of ${entries.length} topics marked completed.`}
            />
            <button
              type="button"
              onClick={openAddForm}
              className="inline-flex items-center justify-center rounded-sm border border-accent bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-dark"
            >
              Add learning topic
            </button>
          </div>
          <div
            className="mt-8 h-2 overflow-hidden rounded-sm bg-surface"
            role="progressbar"
            aria-label="Learning completion"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={completionPercentage}
          >
            <span
              className="block h-full bg-accent"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-line p-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                Current topics
              </p>
              <p className="mt-3 text-3xl font-semibold text-ink">{inProgressEntries.length}</p>
            </div>
            <div className="border border-line p-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                Completed
              </p>
              <p className="mt-3 text-3xl font-semibold text-ink">{completedEntries.length}</p>
            </div>
            <div className="border border-line p-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                Planned
              </p>
              <p className="mt-3 text-3xl font-semibold text-ink">{plannedEntries.length}</p>
            </div>
            <div className="border border-line p-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                Related projects
              </p>
              <p className="mt-3 text-3xl font-semibold text-ink">{relatedProjects.length}</p>
            </div>
          </div>
        </div>
      </section>

      {isFormOpen ? (
        <section className="border-b border-line">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
            <LearningEntryForm
              key={editingEntry?.id ?? "new"}
              initialEntry={editingEntry}
              onSubmit={handleSubmit}
              onCancel={() => {
                setIsFormOpen(false);
                setEditingEntry(undefined);
              }}
            />
          </div>
        </section>
      ) : null}

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <SectionHeading
            eyebrow="Learning entries"
            title="Browse and manage topics"
            description="Filter by category and status, then edit or update each entry."
          />
          <div className="mt-8 flex flex-wrap gap-4">
            <label className="text-sm text-muted">
              Category
              <select
                className="ml-2 rounded-sm border border-line bg-paper px-3 py-2 text-sm text-ink"
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
              >
                <option>All categories</option>
                {learningCategories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </label>
            <label className="text-sm text-muted">
              Status
              <select
                className="ml-2 rounded-sm border border-line bg-paper px-3 py-2 text-sm text-ink"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <option>All statuses</option>
                {learningStatuses.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </label>
          </div>

          <p className="mt-6 text-sm text-muted" aria-live="polite">
            {filteredEntries.length}{" "}
            {filteredEntries.length === 1 ? "topic" : "topics"} shown
          </p>

          {filteredEntries.length ? (
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {filteredEntries.map((entry) => (
                <LearningEntryCard
                  key={entry.id}
                  entry={entry}
                  onEdit={openEditForm}
                  onDelete={handleDelete}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-line bg-surface p-8 text-sm text-muted">
              No learning topics match the selected filters.
            </div>
          )}
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-3 lg:px-10">
          <div>
            <SectionHeading eyebrow="Dashboard" title="Current topics" />
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {inProgressEntries.length ? (
                inProgressEntries.map((entry) => (
                  <li key={entry.id} className="py-4 text-sm text-ink">
                    {entry.topic}
                  </li>
                ))
              ) : (
                <li className="py-4 text-sm text-muted">No topics currently in progress.</li>
              )}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Dashboard" title="Recently completed" />
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {completedEntries.length ? (
                completedEntries.map((entry) => (
                  <li key={entry.id} className="py-4 text-sm text-ink">
                    {entry.topic}
                  </li>
                ))
              ) : (
                <li className="py-4 text-sm text-muted">No completed topics yet.</li>
              )}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Dashboard" title="Planned topics" />
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {plannedEntries.length ? (
                plannedEntries.map((entry) => (
                  <li key={entry.id} className="py-4 text-sm text-ink">
                    {entry.topic}
                  </li>
                ))
              ) : (
                <li className="py-4 text-sm text-muted">No planned topics yet.</li>
              )}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
