import { useState } from "react";
import { Bookmark, Clock, MapPin, Plus, Search, User } from "lucide-react";
import { usePortal } from "../context/PortalContext.jsx";
import { DEPARTMENTS } from "../data/courses.js";
import CourseCard from "../components/CourseCard.jsx";
import ResourceFeed from "../components/ResourceFeed.jsx";

const CREDIT_OPTIONS = ["all", "2", "3", "4"];

export default function CoursesPage() {
  const {
    courses,
    bookmarkedCourseIds,
    activeCourseId,
    activeCourse,
    filterQuery,
    setActiveCourseId,
    setFilterQuery,
    toggleBookmark,
    openQuickAdd,
  } = usePortal();

  const [selectedDepartment, setSelectedDepartment] =
    useState("All Departments");
  const [creditFilter, setCreditFilter] = useState("all");
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);

  const normalizedQuery = filterQuery.trim().toLowerCase();

  const filteredCourses = courses.filter((course) => {
    const matchesQuery =
      !normalizedQuery ||
      course.title.toLowerCase().includes(normalizedQuery) ||
      course.code.toLowerCase().includes(normalizedQuery) ||
      course.instructor.toLowerCase().includes(normalizedQuery) ||
      course.department.toLowerCase().includes(normalizedQuery);

    const matchesDepartment =
      selectedDepartment === "All Departments" ||
      course.department === selectedDepartment;

    const matchesCredits =
      creditFilter === "all" || String(course.credits) === creditFilter;

    const matchesBookmark =
      !bookmarkedOnly || bookmarkedCourseIds.includes(course.id);

    return (
      matchesQuery && matchesDepartment && matchesCredits && matchesBookmark
    );
  });

  const handleClearFilters = () => {
    setFilterQuery("");
    setSelectedDepartment("All Departments");
    setCreditFilter("all");
    setBookmarkedOnly(false);
  };

  const isSelectedBookmarked = activeCourse
    ? bookmarkedCourseIds.includes(activeCourse.id)
    : false;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
            Course Explorer
          </h1>
          <p className="mt-1.5 text-sm text-ink-secondary">
            Filter Fall 2026 courses by department or credits, inspect details, and bookmark classes to your desk.
          </p>
        </div>

        <p className="whitespace-nowrap shrink-0 text-xs text-ink-muted tabular-nums">
          Showing {filteredCourses.length} of {courses.length} courses
          <span aria-hidden="true"> · </span>
          {bookmarkedCourseIds.length} bookmarked
        </p>
      </div>

      <section
        aria-label="Course filters"
        className="space-y-4 rounded-lg border border-line bg-surface p-4 sm:p-5"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <label htmlFor="course-search" className="sr-only">
              Search courses by title, code, or instructor
            </label>
            <input
              id="course-search"
              type="search"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Search by title, code (e.g. CS-301), or instructor..."
              className="w-full rounded-md border border-line bg-canvas py-2 pr-3 pl-9 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="credit-filter" className="sr-only">
              Filter by credit hours
            </label>
            <select
              id="credit-filter"
              value={creditFilter}
              onChange={(e) => setCreditFilter(e.target.value)}
              className="w-full rounded-md border border-line bg-canvas px-3 py-2 text-sm text-ink focus:border-accent focus:bg-surface focus:outline-none"
            >
              {CREDIT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option === "all" ? "All credit hours" : `${option} credits`}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <button
              type="button"
              onClick={() => setBookmarkedOnly((prev) => !prev)}
              aria-pressed={bookmarkedOnly}
              className={`flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-md border px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                bookmarkedOnly
                  ? "border-accent bg-accent text-white"
                  : "border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink"
              }`}
            >
              <Bookmark
                className="h-4 w-4"
                fill={bookmarkedOnly ? "currentColor" : "none"}
                aria-hidden="true"
              />
              Bookmarked only
            </button>
          </div>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Department filter"
        >
          {DEPARTMENTS.map((department) => {
            const isActive = selectedDepartment === department;
            return (
              <button
                key={department}
                type="button"
                onClick={() => setSelectedDepartment(department)}
                aria-pressed={isActive}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-accent text-white"
                    : "bg-surface-subtle text-ink-secondary hover:text-ink"
                }`}
              >
                {department}
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {filteredCourses.length === 0 ? (
            <div className="rounded-lg border border-line bg-surface p-10 text-center">
              <p className="text-base font-medium text-ink">
                No courses match your current filters
              </p>
              <p className="mt-1.5 text-sm text-ink-muted">
                Adjust the search query, department, or credit filter to view the catalog.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-5 rounded-md border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  isSelected={course.id === activeCourseId}
                  isBookmarked={bookmarkedCourseIds.includes(course.id)}
                  onSelect={setActiveCourseId}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
          {activeCourse ? (
            <>
              <section className="rounded-lg border border-line bg-surface p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs font-medium text-accent">
                      {activeCourse.code}
                      <span aria-hidden="true"> · </span>
                      {activeCourse.term}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-semibold leading-tight text-ink">
                      {activeCourse.title}
                    </h2>
                    <p className="mt-1 text-xs text-ink-muted">
                      {activeCourse.department}
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">
                        {activeCourse.credits} Credits
                      </span>
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  {activeCourse.description}
                </p>

                <dl className="mt-5 space-y-2.5 border-y border-line py-4 text-sm">
                  <div className="flex items-center gap-2.5 text-ink-secondary">
                    <User
                      className="h-4 w-4 shrink-0 text-ink-muted"
                      aria-hidden="true"
                    />
                    <dt className="sr-only">Instructor</dt>
                    <dd>{activeCourse.instructor}</dd>
                  </div>
                  <div className="flex items-center gap-2.5 text-ink-secondary">
                    <Clock
                      className="h-4 w-4 shrink-0 text-ink-muted"
                      aria-hidden="true"
                    />
                    <dt className="sr-only">Schedule</dt>
                    <dd>{activeCourse.schedule}</dd>
                  </div>
                  <div className="flex items-center gap-2.5 text-ink-secondary">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-ink-muted"
                      aria-hidden="true"
                    />
                    <dt className="sr-only">Room</dt>
                    <dd>{activeCourse.room}</dd>
                  </div>
                  <div className="flex items-baseline gap-2.5 pt-1 text-ink-secondary">
                    <dt className="shrink-0 text-xs font-medium text-ink-muted">
                      Prerequisites:
                    </dt>
                    <dd className="text-xs leading-relaxed text-ink">
                      {activeCourse.prerequisites}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5">
                  <h3 className="text-xs font-semibold text-ink">
                    Syllabus Focus Areas
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-ink-secondary">
                    {activeCourse.syllabus.map((module, index) => (
                      <li key={module} className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs text-ink-muted tabular-nums">
                          0{index + 1}.
                        </span>
                        <span>{module}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openQuickAdd(activeCourse.code)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover cursor-pointer"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Log study session
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleBookmark(activeCourse.id)}
                    aria-pressed={isSelectedBookmarked}
                    className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md border px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                      isSelectedBookmarked
                        ? "border-accent bg-accent-soft text-accent"
                        : "border-line-strong bg-surface text-ink hover:bg-surface-subtle"
                    }`}
                  >
                    <Bookmark
                      className="h-4 w-4"
                      fill={isSelectedBookmarked ? "currentColor" : "none"}
                      aria-hidden="true"
                    />
                    {isSelectedBookmarked ? "Bookmarked" : "Bookmark"}
                  </button>
                </div>
              </section>

              <ResourceFeed
                query={activeCourse.readingQuery}
                limit={4}
                title={`Reading list for ${activeCourse.code}`}
                subtitle="Fetched via Open Library"
              />
            </>
          ) : (
            <section className="rounded-lg border border-line bg-surface p-8 text-center">
              <p className="text-sm font-medium text-ink">
                Select a course to inspect
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Choose any card from the list to view syllabus details and related textbooks.
              </p>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
