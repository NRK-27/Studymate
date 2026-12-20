import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Note = {
  id: string;
  title: string;
  body: string;
  subject: string;
  updatedAt: string;
};

export type ResourceKind = "material" | "document";

export type Resource = {
  id: string;
  title: string;
  subject: string;
  type: string;
  kind: ResourceKind;
  detail: string;
  fileUri?: string;
  size?: number;
  addedAt: string;
};

type StudyState = {
  notes: Note[];
  resources: Resource[];
};

type StudyDataContextValue = StudyState & {
  hydrated: boolean;
  addNote: (note: Omit<Note, "id" | "updatedAt">) => void;
  updateNote: (id: string, patch: Omit<Note, "id" | "updatedAt">) => void;
  deleteNote: (id: string) => void;
  addResource: (resource: Omit<Resource, "id" | "addedAt">) => void;
};

const STORAGE_KEY = "@studymate/study-state-v1";

const seedState: StudyState = {
  notes: [
    {
      id: "note-biology",
      title: "Cellular respiration — quick recall",
      body: "Glycolysis happens in the cytoplasm. The Krebs cycle and electron transport chain happen in the mitochondria.",
      subject: "Biology",
      updatedAt: "Today · 08:45",
    },
    {
      id: "note-essay",
      title: "Essay angles: climate policy",
      body: "Compare incentives, public trust, and measurable outcomes. Use one local example to ground the argument.",
      subject: "English",
      updatedAt: "Yesterday · 19:20",
    },
    {
      id: "note-calculus",
      title: "Calculus exam — remember",
      body: "Check the domain before differentiating. Draw a quick sign chart when the function has a critical point.",
      subject: "Calculus",
      updatedAt: "Mon · 16:10",
    },
  ],
  resources: [
    {
      id: "resource-bio",
      title: "Chapter 4 study guide",
      subject: "Biology",
      type: "PDF",
      kind: "material",
      detail: "14 pages · Added today",
      addedAt: "Today",
    },
    {
      id: "resource-calc",
      title: "Calculus formula sheet",
      subject: "Calculus",
      type: "SHEET",
      kind: "material",
      detail: "Reference · Added yesterday",
      addedAt: "Yesterday",
    },
    {
      id: "resource-lab",
      title: "Chemistry lab report",
      subject: "Chemistry",
      type: "DOCX",
      kind: "document",
      detail: "1.8 MB · Saved Monday",
      addedAt: "Monday",
    },
    {
      id: "resource-reading",
      title: "The focused student",
      subject: "Reading",
      type: "LINK",
      kind: "material",
      detail: "12 min read · Saved Monday",
      addedAt: "Monday",
    },
  ],
};

const StudyDataContext = createContext<StudyDataContextValue | null>(null);

function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function StudyDataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StudyState>(seedState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (stored) {
          try {
            setState(JSON.parse(stored) as StudyState);
          } catch {
            setState(seedState);
          }
        }
      })
      .finally(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => undefined);
  }, [hydrated, state]);

  const value = useMemo<StudyDataContextValue>(
    () => ({
      ...state,
      hydrated,
      addNote: (note) =>
        setState((current) => ({
          ...current,
          notes: [
            {
              ...note,
              id: makeId("note"),
              updatedAt: "Just now",
            },
            ...current.notes,
          ],
        })),
      updateNote: (id, patch) =>
        setState((current) => ({
          ...current,
          notes: current.notes.map((note) =>
            note.id === id ? { ...note, ...patch, updatedAt: "Just now" } : note,
          ),
        })),
      deleteNote: (id) =>
        setState((current) => ({
          ...current,
          notes: current.notes.filter((note) => note.id !== id),
        })),
      addResource: (resource) =>
        setState((current) => ({
          ...current,
          resources: [
            {
              ...resource,
              id: makeId("resource"),
              addedAt: "Just now",
            },
            ...current.resources,
          ],
        })),
    }),
    [hydrated, state],
  );

  return <StudyDataContext.Provider value={value}>{children}</StudyDataContext.Provider>;
}

export function useStudyData() {
  const context = useContext(StudyDataContext);
  if (!context) throw new Error("useStudyData must be used inside StudyDataProvider");
  return context;
}
