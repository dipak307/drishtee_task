export default function Navbar({ toggleSidebar }) {
  return (
    <header className="navbar">
      <h2>Population Dashboard</h2>
      <button
        className="hamburger"
        onClick={toggleSidebar}
        aria-label="Toggle Menu"
      >
        ☰
      </button>
    </header>
  );
}