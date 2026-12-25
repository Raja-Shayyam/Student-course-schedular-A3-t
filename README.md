# StudyCorner — Student Study Desk Portal

A productivity-first corner-desk student portal built with React, JavaScript (ES Modules), Vite, React Router, Context API, Tailwind CSS, and the Open Library Search API.

## Project Structure

```text
├── index.html
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── context/
    │   └── PortalContext.jsx
    ├── hooks/
    │   └── useReadingResources.js
    ├── data/
    │   └── courses.js
    ├── components/
    │   ├── Navbar.jsx
    │   ├── StatStrip.jsx
    │   ├── RecordForm.jsx
    │   ├── CourseCard.jsx
    │   └── ResourceFeed.jsx
    └── pages/
        ├── DeskPage.jsx
        ├── CoursesPage.jsx
        └── RecordsPage.jsx
```

## Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Routes

- **`/` — Study Desk**: KPI summary strip (hours, completed sessions, bookmarked courses, average GPA), active focus queue, quick-add student record form, bookmarked courses list, and live Open Library reading feed.
- **`/courses` — Course Explorer**: Live search synced with Context, department and credit filters, bookmarked-only toggle, course cards, and a `find()`-powered detail panel with syllabus focus areas and subject-specific reading references.
- **`/records` — Student Records & Planner**: Full study log table with inline row editing (`studentName`, `courseCode`, `topic`, `hours`, `gpa`), completion status toggle, deletion, filtering by status/course/search, summary totals, and local persistence.

## Context State Shape (`PortalContext`)

Shared state stored in `src/context/PortalContext.jsx` and persisted to `localStorage` (`studycorner_records_v1` and `studycorner_bookmarks_v1`):

- `courses`: Static catalog of Fall 2026 courses
- `records`: Array of `{ id, studentName, courseCode, topic, hours, gpa, completed, updatedAt }`
- `bookmarkedCourseIds`: Array of bookmarked course IDs
- `activeCourseId` / `activeCourse`: Currently selected course resolved with `find()`
- `filterQuery`: Shared search string
- Actions: `addRecord`, `updateRecord`, `toggleRecordStatus`, `deleteRecord`, `toggleBookmark`, `setActiveCourseId`, `setFilterQuery`, `openQuickAdd`, `closeQuickAdd`, `resetSampleData`

## Public API Integration

Uses the **Open Library Search API** via the custom hook `src/hooks/useReadingResources.js`:

```text
https://openlibrary.org/search.json?q={query}&limit={limit}&fields=key,title,author_name,first_publish_year,edition_count
```

Implemented inside `useEffect` with an `AbortController`, loading skeleton placeholders, explicit error state banner, and a retry button.

## Deployment Notes (Vercel)

Includes `vercel.json` with an SPA rewrite rule so direct navigation or browser refreshes on `/courses` and `/records` serve `index.html`.

## Functional Requirements (FR)

| ID | Module | Requirement Description | Priority | Implementation |
| --- | --- | --- | --- | --- |
| **FR-01** | Multi-Page Navigation | Navigate seamlessly between `/` (Study Desk), `/courses` (Course Explorer), and `/records` (Student Records) without full page reloads. | High | `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink` |
| **FR-02** | Study Desk KPI Overview | Display total study records, completed sessions, pending sessions, and total logged study hours. | High | `StatStrip.jsx` derived via `filter()` and `reduce()` |
| **FR-03** | Add Student Record | Submit a controlled form (Student Name, Course Code, Study Topic, Hours, GPA) with inline validation feedback. | High | `RecordForm.jsx` + `[nextEntry, ...prev]` |
| **FR-04** | Toggle Record Status | Mark any study record as **Completed** or **Pending** with a single click, updating counters immediately. | High | `map()` + object spread `{ ...item, completed: !item.completed }` |
| **FR-05** | Delete Record | Remove obsolete or mistaken records from the list. | High | `filter()` inside `PortalContext.jsx` |
| **FR-06** | Filter & Search Records | Filter by status (`All`, `Completed`, `Pending`), course, and case-insensitive search across name, code, and topic. | High | Chained `filter()` + `.toLowerCase().includes()` |
| **FR-07** | Course Explorer & Search | Browse courses with code, title, credits, and department, plus live search, department selector, and credit filter. | High | `CourseCard.jsx`, `map()`, `filter()` |
| **FR-08** | Course Detail Inspection | Clicking a course shows its syllabus summary, prerequisites, schedule, room, and instructor metadata. | High | `find()` matching `activeCourseId` in Context |
| **FR-09** | Bookmark / Focus Courses | Bookmark priority courses so they stay pinned on the Study Desk. | Medium | Shared `bookmarkedCourseIds` in `PortalContext.jsx` |
| **FR-10** | Live Public API Integration | Fetch real-time reading references from the Open Library Search API based on course topic or search query. | High | `useReadingResources.js` (`useEffect` + `fetch()` + `AbortController`) |
| **FR-11** | API State Feedback | Render loading skeleton, empty-state message, and error banner with a Retry button. | High | Conditional rendering in `ResourceFeed.jsx` |
| **FR-12** | Client-Side Persistence | Persist added records, status toggles, and bookmarks across browser refreshes. | Medium | `localStorage` synced inside `useEffect` |

## Non-Functional Requirements (NFR)

| ID | Category | Specification | Verification |
| --- | --- | --- | --- |
| **NFR-01** | Performance | Client-side navigation with zero full document reloads. | React Router SPA navigation |
| **NFR-02** | API Resilience | Pending `fetch()` requests abort on query change or unmount. | `AbortController` cleanup in `useEffect` |
| **NFR-03** | Usability | Clear visual distinction for Pending vs. Completed and minimal clicks for core actions. | Inline controls and accessible status icons + labels |
| **NFR-04** | Responsiveness | Adapts cleanly across desktop, tablet, and mobile viewports. | Responsive Tailwind CSS grid (`sm`, `md`, `lg`) |
| **NFR-05** | Reliability | Core local CRUD and course browsing stay usable if Open Library is unreachable. | Isolated error alert with Retry button |
| **NFR-06** | Maintainability | Clean ES module separation across `components/`, `pages/`, `context/`, `hooks/`, and `data/`. | Verified directory structure |
| **NFR-07** | Accessibility | Associated form labels (`useId`), explicit button `type` attributes, and high-contrast text. | Semantic HTML and keyboard focus rings |
| **NFR-08** | Compatibility & Deployment | Modern evergreen browsers with SPA route reloads supported on Vercel. | Vite build + `vercel.json` rewrite rule |
