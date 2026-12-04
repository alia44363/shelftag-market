import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

// Shared top bar on every page. Shows different links when logged in.
export default function Header({ user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  function closeMenu() {
    setMenuOpen(false);
  }

  async function handleLogout() {
    await onLogout();
    closeMenu();
    navigate("/", { state: { message: "You have logged out. See you soon!" } });
  }

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo__tag">ShelfTag</span>
          <span>Market</span>
        </Link>

        <button
          type="button"
          className="menu-button"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close ✕" : "Menu ☰"}
        </button>

        <nav id="main-nav" className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main">
          <NavLink to="/" end onClick={closeMenu}>
            Products
          </NavLink>
          {user && (
            <NavLink to="/products/new" onClick={closeMenu}>
              + Add product
            </NavLink>
          )}
          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          {user ? (
            <>
              <span className="main-nav__user">Hi, {user.username}</span>
              <button type="button" className="nav-button" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={closeMenu}>
                Log in
              </NavLink>
              <NavLink to="/register" className="nav-cta" onClick={closeMenu}>
                Register
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
