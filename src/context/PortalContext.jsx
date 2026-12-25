import { createContext, useContext, useEffect, useState } from "react";
import {
  INITIAL_BOOKMARKS,
  INITIAL_COURSES,
  INITIAL_RECORDS,
} from "../data/courses.js";

const PortalContext = createContext(null);
const RECORDS_STORAGE_KEY = "studycorner_records_v1";
const BOOKMARKS_STORAGE_KEY = "studycorner_bookmarks_v1";

const readStoredArray = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
};

export function PortalProvider({ children }) {
  const [courses] = useState(INITIAL_COURSES);
  const [records, setRecords] = useState(() =>
    readStoredArray(RECORDS_STORAGE_KEY, INITIAL_RECORDS)
  );
  const [bookmarkedCourseIds, setBookmarkedCourseIds] = useState(() =>
    readStoredArray(BOOKMARKS_STORAGE_KEY, INITIAL_BOOKMARKS)
  );
  const [activeCourseId, setActiveCourseId] = useState(
    INITIAL_COURSES[0]?.id ?? null
  );
  const [filterQuery, setFilterQuery] = useState("");
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [quickAddCourseCode, setQuickAddCourseCode] = useState(
    INITIAL_COURSES[0]?.code ?? "CS-301"
  );

  useEffect(() => {
    try {
      localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(records));
    } catch {
      // Ignore storage quota errors in restricted browser contexts.
    }
  }, [records]);

  useEffect(() => {
    try {
      localStorage.setItem(
        BOOKMARKS_STORAGE_KEY,
        JSON.stringify(bookmarkedCourseIds)
      );
    } catch {
      // Ignore storage quota errors.
    }
  }, [bookmarkedCourseIds]);

  const addRecord = ({ studentName, courseCode, topic, hours, gpa }) => {
    const today = new Date().toISOString().slice(0, 10);
    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `rec-${Date.now()}`;

    const nextEntry = {
      id,
      studentName: studentName.trim(),
      courseCode,
      topic: topic.trim(),
      hours: Number.isFinite(Number(hours)) && Number(hours) > 0 ? Number(hours) : 1,
      gpa: Number.isFinite(Number(gpa))
        ? Math.min(4, Math.max(0, Number(gpa)))
        : 3.5,
      completed: false,
      updatedAt: today,
    };

    setRecords((prev) => [nextEntry, ...prev]);
  };

  const updateRecord = (id, patch) => {
    const today = new Date().toISOString().slice(0, 10);
    setRecords((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...patch, updatedAt: today } : item
      )
    );
  };

  const toggleRecordStatus = (id) => {
    const today = new Date().toISOString().slice(0, 10);
    setRecords((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed, updatedAt: today }
          : item
      )
    );
  };

  const deleteRecord = (id) => {
    setRecords((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleBookmark = (courseId) => {
    setBookmarkedCourseIds((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId]
    );
  };

  const openQuickAdd = (defaultCourseCode) => {
    if (defaultCourseCode) {
      setQuickAddCourseCode(defaultCourseCode);
    }
    setIsQuickAddOpen(true);
  };

  const closeQuickAdd = () => {
    setIsQuickAddOpen(false);
  };

  const resetSampleData = () => {
    setRecords(INITIAL_RECORDS);
    setBookmarkedCourseIds(INITIAL_BOOKMARKS);
  };

  const activeCourse =
    courses.find((course) => course.id === activeCourseId) ?? null;

  return (
    <PortalContext.Provider
      value={{
        courses,
        records,
        bookmarkedCourseIds,
        activeCourseId,
        activeCourse,
        filterQuery,
        isQuickAddOpen,
        quickAddCourseCode,
        setActiveCourseId,
        setFilterQuery,
        addRecord,
        updateRecord,
        toggleRecordStatus,
        deleteRecord,
        toggleBookmark,
        openQuickAdd,
        closeQuickAdd,
        resetSampleData,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export const usePortal = () => {
  const context = useContext(PortalContext);
  if (!context) {
    throw new Error("usePortal must be used inside a PortalProvider.");
  }
  return context;
};
