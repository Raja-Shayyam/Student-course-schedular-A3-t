import { useState } from "react";
import { AlertTriangle, ExternalLink, RefreshCw, Search } from "lucide-react";
import { useReadingResources } from "../hooks/useReadingResources.js";

const QUICK_TOPICS = [
  { label: "Computer Science", query: "computer science" },
  { label: "Algorithms", query: "algorithms" },
  { label: "React & Web", query: "javascript react" },
  { label: "Databases", query: "database systems" },
];

export default function ResourceFeed({
  query = "computer science",
  limit = 5,
  allowSearch = false,
  title = "Reading References",
  subtitle = "Live Open Library catalog results",
}) {
  const [activeQuery, setActiveQuery] = useState(query);
  const [inputValue, setInputValue] = useState(query);

  const effectiveQuery = allowSearch ? activeQuery : query;
  const { items, loading, error, retry } = useReadingResources(
    effectiveQuery,
    limit
  );

  const handleSearch = (event) => {
    event.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed) {
      setActiveQuery(trimmed);
    }
  };

  const handleTopicPick = (topicQuery) => {
    setInputValue(topicQuery);
    setActiveQuery(topicQuery);
  };

  return (
    <section className="rounded-lg border border-line bg-surface p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-ink">{title}</h2>
          <p className="mt-0.5 text-xs text-ink-muted">
            {subtitle}
            <span aria-hidden="true"> · </span>
            Query: {effectiveQuery}
          </p>
        </div>

        <button
          type="button"
          onClick={retry}
          disabled={loading}
          aria-label="Refresh reading references"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
            aria-hidden="true"
          />
          Refresh
        </button>
      </div>

      {allowSearch && (
        <div className="mt-4 space-y-3">
          <form onSubmit={handleSearch} className="flex gap-2">
            <label htmlFor="openlibrary-search" className="sr-only">
              Search Open Library textbooks
            </label>
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="openlibrary-search"
                type="search"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Search Open Library topics..."
                className="w-full rounded-md border border-line bg-canvas py-2 pr-3 pl-9 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="whitespace-nowrap shrink-0 rounded-md border border-line-strong bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle cursor-pointer"
            >
              Search
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_TOPICS.map(({ label, query: topicQuery }) => {
              const isActive =
                activeQuery.toLowerCase() === topicQuery.toLowerCase();
              return (
                <button
                  key={topicQuery}
                  type="button"
                  onClick={() => handleTopicPick(topicQuery)}
                  className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-accent text-white"
                      : "bg-surface-subtle text-ink-secondary hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-4 border-t border-line pt-2">
        {loading ? (
          <div
            className="divide-y divide-line"
            role="status"
            aria-label="Loading reading references"
          >
            {Array.from({ length: limit }).map((_, idx) => (
              <div key={idx} className="space-y-2 py-3.5">
                <div className="h-4 w-4/5 animate-pulse rounded bg-surface-subtle" />
                <div className="h-3 w-2/5 animate-pulse rounded bg-surface-subtle" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div
            role="alert"
            className="mt-2 flex flex-col gap-3 rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                aria-hidden="true"
              />
              <div>
                <p className="font-medium">Could not load live references</p>
                <p className="mt-0.5 text-xs text-amber-900">{error}</p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={retry}
                className="inline-flex items-center gap-1.5 rounded-md border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-amber-950 transition-colors hover:bg-amber-100 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Retry request
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="py-8 text-center">
            <p className="text-sm font-medium text-ink">
              No matching titles found
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Try a broader subject term such as algorithms or statistics.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {items.map(
              ({
                key,
                title: bookTitle,
                author_name,
                first_publish_year,
                edition_count,
              }) => {
                const author = author_name?.[0] || "Unknown author";
                const workUrl = `https://openlibrary.org${key}`;

                return (
                  <li key={key} className="py-3">
                    <a
                      href={workUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-start justify-between gap-3 rounded focus-visible:outline-accent"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ink group-hover:text-accent transition-colors">
                          {bookTitle}
                        </p>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          {author}
                          {first_publish_year ? (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span className="tabular-nums">
                                {first_publish_year}
                              </span>
                            </>
                          ) : null}
                          {edition_count ? (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span className="tabular-nums">
                                {edition_count}{" "}
                                {edition_count === 1 ? "edition" : "editions"}
                              </span>
                            </>
                          ) : null}
                        </p>
                      </div>
                      <ExternalLink
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-accent transition-colors"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              }
            )}
          </ul>
        )}
      </div>
    </section>
  );
}
