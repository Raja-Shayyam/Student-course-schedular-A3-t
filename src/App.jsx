import { useEffect } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import { X } from "lucide-react";
import { usePortal } from "./context/PortalContext.jsx";
import Navbar from "./components/Navbar.jsx";
import RecordForm from "./components/RecordForm.jsx";
import DeskPage from "./pages/DeskPage.jsx";
import CoursesPage from "./pages/CoursesPage.jsx";
import RecordsPage from "./pages/RecordsPage.jsx";

function QuickAddModal() {
  const { isQuickAddOpen, quickAddCourseCode, closeQuickAdd } = usePortal();

  useEffect(() => {
    if (!isQuickAddOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeQuickAdd();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isQuickAddOpen, closeQuickAdd]);

  if (!isQuickAddOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-add-modal-title"
      onClick={closeQuickAdd}
    >
      <div
        className="w-full max-w-lg rounded-lg border border-line bg-surface p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-line pb-4">
          <div>
            <h2
              id="quick-add-modal-title"
              className="font-display text-xl font-semibold text-ink"
            >
              Log Study Record
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Add a session to your active queue. Saved locally to this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={closeQuickAdd}
            aria-label="Close modal"
            className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <RecordForm
          defaultCourseCode={quickAddCourseCode}
          onSuccess={closeQuickAdd}
          submitLabel="Add to Queue"
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<DeskPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/records" element={<RecordsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            StudyCorner · Personal corner-desk student portal · Local browser persistence
          </p>
          <div className="flex items-center gap-4">
            <Link to="/" className="hover:text-ink transition-colors">
              Study Desk
            </Link>
            <Link to="/courses" className="hover:text-ink transition-colors">
              Courses
            </Link>
            <Link to="/records" className="hover:text-ink transition-colors">
              Records
            </Link>
          </div>
        </div>
      </footer>

      <QuickAddModal />
    </div>
  );
}
