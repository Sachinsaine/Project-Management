import { Link } from "react-router-dom";
import styles from "./navbar.module.css";
import { useState } from "react";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={styles.header}>
        <nav className={styles.navbar}>
          <Link to="/" className={styles.logo} onClick={closeMenu}>
            <span className={styles.logoIcon}>P</span>
            <span>ProjectFlow</span>
          </Link>

          <button
            className={styles.menuToggle}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <div
            className={`${styles.navLinks} ${
              menuOpen ? styles.navLinksOpen : ""
            }`}
          >
            <a href="#home" onClick={closeMenu}>
              Home
            </a>
            <a href="#features" onClick={closeMenu}>
              Features
            </a>
            <a href="#how-it-works" onClick={closeMenu}>
              How It Works
            </a>
            <a href="#faq" onClick={closeMenu}>
              FAQ
            </a>

            <div className={styles.mobileActions}>
              <Link to="/login" className={styles.loginBtn} onClick={closeMenu}>
                Login
              </Link>
              <Link
                to="/register"
                className={styles.signupBtn}
                onClick={closeMenu}
              >
                Get Started
              </Link>
            </div>
          </div>

          <div className={styles.navActions}>
            <Link to="/login" className={styles.loginBtn}>
              Login
            </Link>
            <Link to="/register" className={styles.signupBtn}>
              Get Started
            </Link>
          </div>
        </nav>
      </header>
    </>
  );
};
