import { useEffect, useState } from "react";
// React topic: npm packages. react-icons was installed with npm; we import icons from it.
import { FiMenu, FiX } from "react-icons/fi";
import { ThemeToggle } from "./ThemeToggle";

// This component renders the top navigation and the mobile menu.
// React topic: Props. `name` and `links` come from App.
export function Header({ name, links }) {
  // React topic: State.
  // isMenuOpen is a value React remembers. setIsMenuOpen changes it and redraws the header.
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // React topic: useEffect with a dependency and cleanup.
  // While the menu is open, the Escape key closes it.
  useEffect(() => {
    if (!isMenuOpen) return;

    // This function closes the menu when Escape is pressed.
    function handleKeyDown(event) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    // Cleanup: remove the listener when the menu closes.
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  // This function closes the menu after a visitor chooses a section.
  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        {/* React topic: Events. onClick gets a function: React calls it on click. */}
        <a className="brand" href="#top" onClick={closeMenu}>
          {name}
        </a>

        <div className="nav-actions">
          <ThemeToggle />
          <button
            className="menu-button"
            type="button"
            // React topic: JSX. { } puts any JavaScript value into an attribute.
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="main-menu"
            // React topic: State. The "updater" form uses the current value to make the next one.
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            {/* React topic: Conditional rendering with a ternary: show X or the menu icon. */}
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* React topic: Styling. The class name changes with the state. */}
        <div id="main-menu" className={`nav-links ${isMenuOpen ? "is-open" : ""}`}>
          {/* React topic: Lists. map() turns each link object into an <a>. key must be unique. */}
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
