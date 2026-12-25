import { usePortal } from "../context/PortalContext.jsx";

export default function StatStrip() {
  const { records, bookmarkedCourseIds, courses } = usePortal();

  const totalHours = records.reduce((sum, item) => sum + item.hours, 0);
  const completedCount = records.filter((item) => item.completed).length;
  const pendingCount = records.filter((item) => !item.completed).length;
  const averageGpa =
    records.length > 0
      ? records.reduce((sum, item) => sum + item.gpa, 0) / records.length
      : 0;

  const stats = [
    {
      label: "Total Study Records",
      value: `${records.length}`,
      detail: `${bookmarkedCourseIds.length} of ${courses.length} courses bookmarked`,
    },
    {
      label: "Completed Sessions",
      value: `${completedCount}`,
      detail: `${
        records.length > 0
          ? Math.round((completedCount / records.length) * 100)
          : 0
      }% completion rate`,
    },
    {
      label: "Pending Sessions",
      value: `${pendingCount}`,
      detail: pendingCount === 1 ? "1 session in progress" : `${pendingCount} sessions in progress`,
    },
    {
      label: "Total Logged Hours",
      value: `${totalHours.toFixed(1)}h`,
      detail: `Average GPA ${averageGpa.toFixed(2)} / 4.00`,
    },
  ];

  return (
    <section
      aria-label="Study metrics summary"
      className="grid grid-cols-1 divide-y divide-line rounded-lg border border-line bg-surface sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
    >
      {stats.map(({ label, value, detail }, index) => (
        <div
          key={label}
          className={`px-5 py-4 sm:px-6 sm:py-5 ${
            index < 2 ? "sm:border-b sm:border-line lg:border-b-0" : ""
          } ${index % 2 === 1 ? "sm:border-l sm:border-line lg:border-l-0" : ""}`}
        >
          <p className="text-xs font-medium text-ink-muted">{label}</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight text-ink tabular-nums">
            {value}
          </p>
          <p className="mt-1 text-xs text-ink-secondary">{detail}</p>
        </div>
      ))}
    </section>
  );
}
