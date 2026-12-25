import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Trash2,
} from "lucide-react";
import { usePortal } from "../context/PortalContext.jsx";
import StatStrip from "../components/StatStrip.jsx";
import RecordForm from "../components/RecordForm.jsx";
import ResourceFeed from "../components/ResourceFeed.jsx";

const DESK_IMAGE_URL = "/src/assets/images/study_desk_corner_1798210618244.jpg";

export default function DeskPage() {
  const {
    courses,
    records,
    bookmarkedCourseIds,
    toggleRecordStatus,
    deleteRecord,
    setActiveCourseId,
  } = usePortal();
  const [imageFailed, setImageFailed] = useState(false);

  const activeQueue = records.filter((item) => !item.completed);
  const visibleQueue = activeQueue.slice(0, 5);
  const bookmarkedCourses = courses.filter((course) =>
    bookmarkedCourseIds.includes(course.id)
  );

  return (
    <div className="space-y-8">
      <section className="grid grid-cols-1 items-stretch overflow-hidden rounded-lg border border-line bg-surface lg:grid-cols-12">
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
          <p className="text-xs font-medium text-ink-muted">
            Fall 2026 Workspace
            <span aria-hidden="true"> · </span>
            Submission target 26 Dec 2026
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl [text-wrap:balance]">
            Your corner desk for focused coursework.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            Track study sessions, bookmark key courses, and pull live reading references from Open Library without heavy clutter.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-medium">
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-accent underline-offset-4 hover:underline"
            >
              Explore courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/records"
              className="inline-flex items-center gap-1.5 text-ink-secondary underline-offset-4 hover:text-ink hover:underline"
            >
              Open full records table
            </Link>
          </div>
        </div>

        <div className="relative min-h-48 bg-surface-subtle lg:col-span-5 lg:min-h-0">
          {imageFailed ? (
            <div className="flex h-full min-h-48 w-full flex-col items-center justify-center bg-gradient-to-br from-accent-soft to-surface-subtle p-6 text-center">
              <BookOpen className="h-8 w-8 text-accent" aria-hidden="true" />
              <p className="mt-2 text-xs font-medium text-ink-secondary">
                StudyCorner Desk
              </p>
            </div>
          ) : (
            <img
              src={DESK_IMAGE_URL}
              alt="Sunlit corner study desk with stacked academic textbooks and an open notebook"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </section>

      <StatStrip />

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <section className="rounded-lg border border-line bg-surface p-5 sm:p-6">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-ink">
                  Active Focus Queue
                </h2>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Incomplete study sessions synced with Records
                </p>
              </div>
              <Link
                to="/records"
                className="whitespace-nowrap shrink-0 text-xs font-medium text-accent underline-offset-4 hover:underline"
              >
                Manage all ({records.length})
              </Link>
            </div>

            {visibleQueue.length === 0 ? (
              <div className="mt-4 border-t border-line py-8 text-center">
                <p className="text-sm font-medium text-ink">
                  Your study queue is clear
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  Add a new study topic below or review completed entries in Records.
                </p>
              </div>
            ) : (
              <ul className="mt-4 divide-y divide-line border-t border-line">
                {visibleQueue.map(
                  ({ id, studentName, courseCode, topic, hours, gpa }) => (
                    <li
                      key={id}
                      className="flex items-start justify-between gap-3 py-3.5"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <button
                          type="button"
                          onClick={() => toggleRecordStatus(id)}
                          aria-label={`Mark "${topic}" as completed`}
                          className="mt-0.5 shrink-0 text-ink-muted transition-colors hover:text-emerald-700 cursor-pointer"
                        >
                          <Circle className="h-4.5 w-4.5" aria-hidden="true" />
                        </button>

                        <div className="min-w-0">
                          <p className="text-sm font-medium text-ink">{topic}</p>
                          <p className="mt-0.5 text-xs text-ink-muted">
                            <span className="font-mono font-medium text-accent">
                              {courseCode}
                            </span>
                            <span aria-hidden="true"> · </span>
                            <span>{studentName}</span>
                            <span aria-hidden="true"> · </span>
                            <span className="font-mono tabular-nums">
                              {hours.toFixed(1)}h
                            </span>
                            <span aria-hidden="true"> · </span>
                            <span className="font-mono tabular-nums">
                              GPA {gpa.toFixed(1)}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => toggleRecordStatus(id)}
                          className="hidden whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-emerald-700 sm:inline-flex sm:items-center sm:gap-1 cursor-pointer"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          Done
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteRecord(id)}
                          aria-label={`Delete study record "${topic}"`}
                          className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-red-50 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  )
                )}
              </ul>
            )}

            {activeQueue.length > visibleQueue.length && (
              <div className="mt-2 border-t border-line pt-3 text-right">
                <Link
                  to="/records"
                  className="text-xs font-medium text-ink-secondary hover:text-accent hover:underline"
                >
                  View {activeQueue.length - visibleQueue.length} more queued{" "}
                  {activeQueue.length - visibleQueue.length === 1
                    ? "session"
                    : "sessions"}
                </Link>
              </div>
            )}
          </section>

          <section
            id="quick-add-form"
            className="rounded-lg border border-line bg-surface p-5 sm:p-6"
          >
            <div className="mb-4 border-b border-line pb-3">
              <h2 className="text-base font-semibold text-ink">
                Quick-Add Study Record
              </h2>
              <p className="mt-0.5 text-xs text-ink-muted">
                Log a session directly into shared Context state and browser storage
              </p>
            </div>
            <RecordForm submitLabel="Add to Focus Queue" />
          </section>
        </div>

        <div className="space-y-8 lg:col-span-5">
          <ResourceFeed
            query="computer science"
            limit={5}
            allowSearch
            title="Live Reading References"
            subtitle="Open Library public API"
          />

          <section className="rounded-lg border border-line bg-surface p-5 sm:p-6">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-ink">
                  Bookmarked Courses
                </h2>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Quick jump to active course details
                </p>
              </div>
              <Link
                to="/courses"
                className="whitespace-nowrap shrink-0 text-xs font-medium text-accent underline-offset-4 hover:underline"
              >
                All courses
              </Link>
            </div>

            {bookmarkedCourses.length === 0 ? (
              <p className="mt-4 border-t border-line pt-4 text-xs text-ink-muted">
                No courses bookmarked yet. Visit Course Explorer to pin your current classes.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-line border-t border-line">
                {bookmarkedCourses.map(
                  ({ id, code, title, credits, schedule }) => (
                    <li key={id} className="py-3">
                      <Link
                        to="/courses"
                        onClick={() => setActiveCourseId(id)}
                        className="group flex items-baseline justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-ink group-hover:text-accent transition-colors">
                            {title}
                          </p>
                          <p className="mt-0.5 text-xs text-ink-muted">
                            <span className="font-mono">{code}</span>
                            <span aria-hidden="true"> · </span>
                            <span className="tabular-nums">
                              {credits} Credits
                            </span>
                            <span aria-hidden="true"> · </span>
                            <span>{schedule}</span>
                          </p>
                        </div>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  )
                )}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
