import { useEffect, useId, useState } from "react";
import { Check } from "lucide-react";
import { usePortal } from "../context/PortalContext.jsx";

export default function RecordForm({
  defaultCourseCode,
  onSuccess,
  submitLabel = "Save Study Record",
}) {
  const { courses, addRecord } = usePortal();
  const baseId = useId();
  const studentNameId = `${baseId}-student-name`;
  const courseCodeId = `${baseId}-course-code`;
  const topicId = `${baseId}-topic`;
  const hoursId = `${baseId}-hours`;
  const gpaId = `${baseId}-gpa`;

  const [studentName, setStudentName] = useState("Raja Shayyam");
  const [courseCode, setCourseCode] = useState(
    defaultCourseCode || courses[0]?.code || "CS-301"
  );
  const [topic, setTopic] = useState("");
  const [hours, setHours] = useState("2.0");
  const [gpa, setGpa] = useState("3.7");
  const [error, setError] = useState("");
  const [savedNotice, setSavedNotice] = useState("");

  useEffect(() => {
    if (defaultCourseCode) {
      setCourseCode(defaultCourseCode);
    }
  }, [defaultCourseCode]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    setSavedNotice("");

    const cleanedName = studentName.trim();
    const cleanedTopic = topic.trim();
    const parsedHours = Number(hours);
    const parsedGpa = Number(gpa);

    if (cleanedName.length < 2) {
      setError("Enter a student name (at least 2 characters).");
      return;
    }

    if (cleanedTopic.length < 4) {
      setError("Describe the study topic or milestone (at least 4 characters).");
      return;
    }

    if (!Number.isFinite(parsedHours) || parsedHours <= 0 || parsedHours > 24) {
      setError("Study hours must be between 0.5 and 24.");
      return;
    }

    if (!Number.isFinite(parsedGpa) || parsedGpa < 0 || parsedGpa > 4) {
      setError("Target GPA must be between 0.0 and 4.0.");
      return;
    }

    addRecord({
      studentName: cleanedName,
      courseCode,
      topic: cleanedTopic,
      hours: parsedHours,
      gpa: parsedGpa,
    });

    setTopic("");
    setSavedNotice(`Added ${courseCode} session to your study queue.`);

    if (onSuccess) {
      onSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={studentNameId}
            className="mb-1.5 block text-xs font-medium text-ink-secondary"
          >
            Student name
          </label>
          <input
            id={studentNameId}
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="e.g. Raja Shayyam"
            className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={courseCodeId}
            className="mb-1.5 block text-xs font-medium text-ink-secondary"
          >
            Course
          </label>
          <select
            id={courseCodeId}
            value={courseCode}
            onChange={(e) => setCourseCode(e.target.value)}
            className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink transition-colors focus:border-accent focus:outline-none"
          >
            {courses.map(({ code, title }) => (
              <option key={code} value={code}>
                {code} — {title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={topicId}
          className="mb-1.5 block text-xs font-medium text-ink-secondary"
        >
          Study topic or note
        </label>
        <input
          id={topicId}
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g. Graph traversal notes and problem set 4"
          className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-accent focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={hoursId}
            className="mb-1.5 block text-xs font-medium text-ink-secondary"
          >
            Hours
          </label>
          <input
            id={hoursId}
            type="number"
            step="0.5"
            min="0.5"
            max="24"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            className="w-full rounded-md border border-line bg-surface px-3 py-2 font-mono text-sm text-ink tabular-nums transition-colors focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={gpaId}
            className="mb-1.5 block text-xs font-medium text-ink-secondary"
          >
            GPA (0.0–4.0)
          </label>
          <input
            id={gpaId}
            type="number"
            step="0.1"
            min="0"
            max="4"
            value={gpa}
            onChange={(e) => setGpa(e.target.value)}
            className="w-full rounded-md border border-line bg-surface px-3 py-2 font-mono text-sm text-ink tabular-nums transition-colors focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}

      {savedNotice && (
        <p
          role="status"
          className="flex items-center gap-1.5 text-xs font-medium text-emerald-700"
        >
          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {savedNotice}
        </p>
      )}

      <div className="flex items-center justify-end pt-1">
        <button
          type="submit"
          className="whitespace-nowrap rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-accent-hover cursor-pointer"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
