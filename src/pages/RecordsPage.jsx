import { useState } from "react";
import {
  Check,
  CheckCircle2,
  Circle,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { usePortal } from "../context/PortalContext.jsx";

const STATUS_TABS = [
  { key: "all", label: "All" },
  { key: "completed", label: "Completed" },
  { key: "active", label: "Pending" },
];

export default function RecordsPage() {
  const {
    courses,
    records,
    updateRecord,
    toggleRecordStatus,
    deleteRecord,
    openQuickAdd,
    resetSampleData,
  } = usePortal();

  const [statusFilter, setStatusFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(null);
  const [rowError, setRowError] = useState("");

  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredRecords = records.filter((record) => {
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && !record.completed) ||
      (statusFilter === "completed" && record.completed);

    const matchesCourse =
      courseFilter === "all" || record.courseCode === courseFilter;

    const matchesSearch =
      !normalizedSearch ||
      record.studentName.toLowerCase().includes(normalizedSearch) ||
      record.topic.toLowerCase().includes(normalizedSearch) ||
      record.courseCode.toLowerCase().includes(normalizedSearch);

    return matchesStatus && matchesCourse && matchesSearch;
  });

  const totalFilteredHours = filteredRecords.reduce(
    (sum, item) => sum + item.hours,
    0
  );
  const completedFilteredCount = filteredRecords.filter(
    (item) => item.completed
  ).length;
  const averageFilteredGpa =
    filteredRecords.length > 0
      ? filteredRecords.reduce((sum, item) => sum + item.gpa, 0) /
        filteredRecords.length
      : 0;

  const startEditing = (record) => {
    setRowError("");
    setEditingId(record.id);
    setDraft({
      studentName: record.studentName,
      courseCode: record.courseCode,
      topic: record.topic,
      hours: String(record.hours),
      gpa: String(record.gpa),
    });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setDraft(null);
    setRowError("");
  };

  const saveEditing = (id) => {
    if (!draft) return;

    const cleanedName = draft.studentName.trim();
    const cleanedTopic = draft.topic.trim();
    const parsedHours = Number(draft.hours);
    const parsedGpa = Number(draft.gpa);

    if (cleanedName.length < 2) {
      setRowError("Student name must be at least 2 characters.");
      return;
    }

    if (cleanedTopic.length < 3) {
      setRowError("Topic must be at least 3 characters.");
      return;
    }

    if (!Number.isFinite(parsedHours) || parsedHours <= 0 || parsedHours > 24) {
      setRowError("Hours must be between 0.5 and 24.");
      return;
    }

    if (!Number.isFinite(parsedGpa) || parsedGpa < 0 || parsedGpa > 4) {
      setRowError("GPA must be between 0.0 and 4.0.");
      return;
    }

    updateRecord(id, {
      studentName: cleanedName,
      courseCode: draft.courseCode,
      topic: cleanedTopic,
      hours: parsedHours,
      gpa: parsedGpa,
    });

    setEditingId(null);
    setDraft(null);
    setRowError("");
  };

  const clearFilters = () => {
    setStatusFilter("all");
    setCourseFilter("all");
    setSearchTerm("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
            Student Records &amp; Planner
          </h1>
          <p className="mt-1.5 text-sm text-ink-secondary">
            Edit study log entries inline, toggle completion status, and filter by course or progress. Changes persist automatically in localStorage.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={resetSampleData}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-line-strong bg-surface px-3 py-2 text-xs font-medium text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset sample data
          </button>
          <button
            type="button"
            onClick={() => openQuickAdd()}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-accent px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-accent-hover cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add record
          </button>
        </div>
      </div>

      <section
        aria-label="Records filters"
        className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex flex-wrap items-center gap-1 rounded-md bg-surface-subtle p-1">
          {STATUS_TABS.map(({ key, label }) => {
            const count =
              key === "all"
                ? records.length
                : key === "active"
                  ? records.filter((item) => !item.completed).length
                  : records.filter((item) => item.completed).length;

            const isActive = statusFilter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setStatusFilter(key)}
                aria-pressed={isActive}
                className={`whitespace-nowrap rounded px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-surface text-ink shadow-xs"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {label}{" "}
                <span className="ml-1 font-mono text-ink-muted tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <label htmlFor="records-search" className="sr-only">
              Search student records
            </label>
            <input
              id="records-search"
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search student or topic..."
              className="w-full rounded-md border border-line bg-canvas py-1.5 pr-3 pl-9 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none sm:w-56"
            />
          </div>

          <label htmlFor="records-course-filter" className="sr-only">
            Filter records by course
          </label>
          <select
            id="records-course-filter"
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className="rounded-md border border-line bg-canvas px-3 py-1.5 text-sm text-ink focus:border-accent focus:bg-surface focus:outline-none"
          >
            <option value="all">All courses</option>
            {courses.map(({ code }) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>
        </div>
      </section>

      {rowError && (
        <p
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800"
        >
          {rowError}
        </p>
      )}

      <section className="overflow-hidden rounded-lg border border-line bg-surface">
        {filteredRecords.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-base font-medium text-ink">
              {records.length === 0
                ? "No study records yet"
                : "No records match these filters"}
            </p>
            <p className="mt-1.5 text-sm text-ink-muted">
              {records.length === 0
                ? "Log your first study session to start tracking hours and GPA progress."
                : "Try switching back to All or clearing the search filter."}
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              {records.length === 0 ? (
                <button
                  type="button"
                  onClick={() => openQuickAdd()}
                  className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer"
                >
                  Log first record
                </button>
              ) : (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-md border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-surface-subtle cursor-pointer"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-surface-subtle/60 text-xs font-medium text-ink-muted">
                    <th scope="col" className="py-3 pr-3 pl-5">
                      Status
                    </th>
                    <th scope="col" className="px-3 py-3">
                      Student
                    </th>
                    <th scope="col" className="px-3 py-3">
                      Course
                    </th>
                    <th scope="col" className="px-3 py-3">
                      Topic / Notes
                    </th>
                    <th scope="col" className="px-3 py-3 text-right">
                      Hours
                    </th>
                    <th scope="col" className="px-3 py-3 text-right">
                      GPA
                    </th>
                    <th scope="col" className="py-3 pr-5 pl-3 text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {filteredRecords.map((record) => {
                    const isEditing = editingId === record.id && draft !== null;

                    return (
                      <tr
                        key={record.id}
                        className={`transition-colors ${
                          isEditing
                            ? "bg-accent-soft/40"
                            : "hover:bg-surface-subtle/50"
                        }`}
                      >
                        <td className="py-3 pr-3 pl-5 align-middle whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => toggleRecordStatus(record.id)}
                            className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer ${
                              record.completed
                                ? "text-emerald-700 hover:text-emerald-800"
                                : "text-amber-700 hover:text-ink"
                            }`}
                          >
                            {record.completed ? (
                              <>
                                <CheckCircle2
                                  className="h-4 w-4 shrink-0"
                                  aria-hidden="true"
                                />
                                Completed
                              </>
                            ) : (
                              <>
                                <Circle
                                  className="h-4 w-4 shrink-0"
                                  aria-hidden="true"
                                />
                                Pending
                              </>
                            )}
                          </button>
                        </td>

                        <td className="px-3 py-3 align-middle">
                          {isEditing ? (
                            <input
                              type="text"
                              aria-label="Edit student name"
                              value={draft.studentName}
                              onChange={(e) =>
                                setDraft({
                                  ...draft,
                                  studentName: e.target.value,
                                })
                              }
                              className="w-36 rounded border border-line-strong bg-surface px-2 py-1 text-sm text-ink focus:border-accent focus:outline-none"
                            />
                          ) : (
                            <span className="font-medium text-ink">
                              {record.studentName}
                            </span>
                          )}
                        </td>

                        <td className="px-3 py-3 align-middle whitespace-nowrap">
                          {isEditing ? (
                            <select
                              aria-label="Edit course code"
                              value={draft.courseCode}
                              onChange={(e) =>
                                setDraft({
                                  ...draft,
                                  courseCode: e.target.value,
                                })
                              }
                              className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-xs text-ink focus:border-accent focus:outline-none"
                            >
                              {courses.map(({ code }) => (
                                <option key={code} value={code}>
                                  {code}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <span className="font-mono text-xs font-medium text-accent">
                              {record.courseCode}
                            </span>
                          )}
                        </td>

                        <td className="max-w-xs px-3 py-3 align-middle">
                          {isEditing ? (
                            <input
                              type="text"
                              aria-label="Edit study topic"
                              value={draft.topic}
                              onChange={(e) =>
                                setDraft({ ...draft, topic: e.target.value })
                              }
                              className="w-full min-w-[200px] rounded border border-line-strong bg-surface px-2 py-1 text-sm text-ink focus:border-accent focus:outline-none"
                            />
                          ) : (
                            <span
                              className={
                                record.completed
                                  ? "text-ink-muted line-through"
                                  : "text-ink-secondary"
                              }
                            >
                              {record.topic}
                            </span>
                          )}
                        </td>

                        <td className="px-3 py-3 text-right align-middle font-mono text-ink tabular-nums whitespace-nowrap">
                          {isEditing ? (
                            <input
                              type="number"
                              aria-label="Edit hours"
                              step="0.5"
                              min="0.5"
                              max="24"
                              value={draft.hours}
                              onChange={(e) =>
                                setDraft({ ...draft, hours: e.target.value })
                              }
                              className="w-16 rounded border border-line-strong bg-surface px-2 py-1 text-right font-mono text-xs text-ink tabular-nums focus:border-accent focus:outline-none"
                            />
                          ) : (
                            `${record.hours.toFixed(1)}h`
                          )}
                        </td>

                        <td className="px-3 py-3 text-right align-middle font-mono text-ink tabular-nums whitespace-nowrap">
                          {isEditing ? (
                            <input
                              type="number"
                              aria-label="Edit GPA"
                              step="0.1"
                              min="0"
                              max="4"
                              value={draft.gpa}
                              onChange={(e) =>
                                setDraft({ ...draft, gpa: e.target.value })
                              }
                              className="w-16 rounded border border-line-strong bg-surface px-2 py-1 text-right font-mono text-xs text-ink tabular-nums focus:border-accent focus:outline-none"
                            />
                          ) : (
                            record.gpa.toFixed(2)
                          )}
                        </td>

                        <td className="py-3 pr-5 pl-3 text-right align-middle whitespace-nowrap">
                          {isEditing ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => saveEditing(record.id)}
                                aria-label="Save row changes"
                                className="rounded-md p-1.5 text-emerald-700 transition-colors hover:bg-emerald-50 cursor-pointer"
                              >
                                <Check className="h-4 w-4" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={cancelEditing}
                                aria-label="Cancel row edits"
                                className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink cursor-pointer"
                              >
                                <X className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => startEditing(record)}
                                aria-label={`Edit record for ${record.studentName}`}
                                className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink cursor-pointer"
                              >
                                <Pencil
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteRecord(record.id)}
                                aria-label={`Delete record "${record.topic}"`}
                                className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-red-50 hover:text-red-700 cursor-pointer"
                              >
                                <Trash2
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface-subtle/40 px-5 py-3 text-xs text-ink-secondary">
              <span className="tabular-nums">
                Showing {filteredRecords.length}{" "}
                {filteredRecords.length === 1 ? "row" : "rows"}
                <span aria-hidden="true"> · </span>
                {completedFilteredCount} completed
              </span>
              <span className="font-mono tabular-nums text-ink">
                Total: {totalFilteredHours.toFixed(1)}h
                <span aria-hidden="true"> · </span>
                Avg GPA: {averageFilteredGpa.toFixed(2)}
              </span>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
