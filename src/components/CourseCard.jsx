import { Bookmark } from "lucide-react";

export default function CourseCard({
  course,
  isSelected,
  isBookmarked,
  onSelect,
  onToggleBookmark,
}) {
  const { id, code, title, department, credits, instructor } = course;

  return (
    <article
      className={`group flex h-full flex-col justify-between rounded-lg border p-5 transition-colors duration-150 ${
        isSelected
          ? "border-accent bg-accent-soft/45"
          : "border-line bg-surface hover:border-line-strong"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(id)}
            className="text-left focus-visible:rounded cursor-pointer"
          >
            <p className="font-mono text-xs font-medium text-accent tabular-nums">
              {code}
            </p>
            <h3 className="mt-1 text-base font-semibold leading-snug text-ink group-hover:text-accent transition-colors">
              {title}
            </h3>
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(id)}
            aria-label={
              isBookmarked
                ? `Remove bookmark for ${title}`
                : `Bookmark ${title}`
            }
            aria-pressed={isBookmarked}
            className={`shrink-0 rounded-md p-2 transition-colors cursor-pointer ${
              isBookmarked
                ? "text-accent hover:bg-accent-soft"
                : "text-ink-muted hover:bg-surface-subtle hover:text-ink"
            }`}
          >
            <Bookmark
              className="h-4 w-4"
              fill={isBookmarked ? "currentColor" : "none"}
              aria-hidden="true"
            />
          </button>
        </div>

        <p className="mt-2.5 text-xs text-ink-muted">
          {department}
          <span aria-hidden="true"> · </span>
          <span className="tabular-nums">{credits} Credits</span>
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line/80 pt-3 text-xs text-ink-secondary">
        <span className="truncate">{instructor}</span>
        <button
          type="button"
          onClick={() => onSelect(id)}
          className="whitespace-nowrap shrink-0 font-medium text-ink underline-offset-4 hover:text-accent hover:underline cursor-pointer"
        >
          {isSelected ? "Viewing" : "View details"}
        </button>
      </div>
    </article>
  );
}
