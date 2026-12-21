import { useEffect, useState } from "react";

import {
  learningCategories,
  learningStatuses,
  starterLearningEntries,
  type LearningEntry,
  type LearningStatus,
} from "../data/learning";

const STORAGE_KEY = "sushil-portfolio-learning-v1";

type LearningStorageState = {
  entries: LearningEntry[];
  error: string | null;
};

function isLearningEntry(value: unknown): value is LearningEntry {
  if (!value || typeof value !== "object") return false;

  const entry = value as Partial<LearningEntry>;
  return (
    typeof entry.id === "string" &&
    typeof entry.topic === "string" &&
    typeof entry.category === "string" &&
    learningCategories.includes(entry.category as (typeof learningCategories)[number]) &&
    typeof entry.objective === "string" &&
    typeof entry.description === "string" &&
    Array.isArray(entry.keyConcepts) &&
    entry.keyConcepts.every((item) => typeof item === "string") &&
    Array.isArray(entry.practicalExercises) &&
    entry.practicalExercises.every((item) => typeof item === "string") &&
    Array.isArray(entry.resources) &&
    entry.resources.every((item) => typeof item === "string") &&
    typeof entry.implementationNotes === "string" &&
    (entry.relatedProjectSlug === undefined || typeof entry.relatedProjectSlug === "string") &&
    typeof entry.status === "string" &&
    learningStatuses.includes(entry.status as (typeof learningStatuses)[number]) &&
    typeof entry.startDate === "string" &&
    (entry.completionDate === undefined || typeof entry.completionDate === "string")
  );
}

function loadEntries(): LearningStorageState {
  try {
    const storedEntries = window.localStorage.getItem(STORAGE_KEY);
    if (!storedEntries) {
      return { entries: starterLearningEntries, error: null };
    }

    const parsedEntries: unknown = JSON.parse(storedEntries);
    if (!Array.isArray(parsedEntries) || !parsedEntries.every(isLearningEntry)) {
      return {
        entries: starterLearningEntries,
        error: "Saved learning data was invalid. Starter entries were loaded.",
      };
    }

    return { entries: parsedEntries, error: null };
  } catch (error) {
    return {
      entries: starterLearningEntries,
      error:
        error instanceof Error
          ? `Saved learning data could not be read (${error.message}). Starter entries were loaded.`
          : "Saved learning data could not be read. Starter entries were loaded.",
    };
  }
}

export function useLearningEntries() {
  const [state, setState] = useState<LearningStorageState>(loadEntries);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.entries));
    } catch (error) {
      setState((currentState) => ({
        ...currentState,
        error:
          error instanceof Error
            ? `Learning changes could not be saved (${error.message}).`
            : "Learning changes could not be saved.",
      }));
    }
  }, [state.entries]);

  function addEntry(entry: Omit<LearningEntry, "id">) {
    const id = window.crypto.randomUUID();
    setState((currentState) => ({
      ...currentState,
      entries: [...currentState.entries, { ...entry, id }],
    }));
  }

  function updateEntry(updatedEntry: LearningEntry) {
    setState((currentState) => ({
      ...currentState,
      entries: currentState.entries.map((entry) =>
        entry.id === updatedEntry.id ? updatedEntry : entry,
      ),
    }));
  }

  function deleteEntry(id: string) {
    setState((currentState) => ({
      ...currentState,
      entries: currentState.entries.filter((entry) => entry.id !== id),
    }));
  }

  function updateStatus(id: string, status: LearningStatus) {
    setState((currentState) => ({
      ...currentState,
      entries: currentState.entries.map((entry) =>
        entry.id === id
          ? {
              ...entry,
              status,
              completionDate:
                status === "Completed"
                  ? entry.completionDate || new Date().toISOString().slice(0, 10)
                  : undefined,
            }
          : entry,
      ),
    }));
  }

  return {
    entries: state.entries,
    storageError: state.error,
    addEntry,
    updateEntry,
    deleteEntry,
    updateStatus,
  };
}
