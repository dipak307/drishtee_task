export default function Sidebar({
  isOpen,
  setViewMode,
  viewMode,
  setSidebarOpen,
}) {
  return (
    <aside
      className={`sidebar ${isOpen ? "mobile-visible" : "mobile-hidden"}`}
      aria-label="Primary Navigation"
    >
      {/* Close Button - Mobile Only */}
      <button
        className="sidebar-close"
        onClick={() => setSidebarOpen(false)}
        aria-label="Close Menu"
      >
        ✕
      </button>

      <h2 className="sidebar-title">Navigation</h2>

      <nav>
        <ul className="sidebar-list">
          <li>
            <button
              className={`sidebar-link ${
                viewMode === "all" ? "active" : ""
              }`}
              onClick={() => {
                setViewMode("all");
                setSidebarOpen(false);
              }}
            >
              Dashboard
            </button>
          </li>

          <li>
            <button
              className={`sidebar-link ${
                viewMode === "favorites" ? "active" : ""
              }`}
              onClick={() => {
                setViewMode("favorites");
                setSidebarOpen(false);
              }}
            >
              Favorites
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
}