import { Link, NavLink, useNavigate } from "react-router-dom";
import styles from "./navbar.module.css";
import { useContext, useState } from "react";
import { UserAuth } from "../../Context/AuthContext/AuthContext";
import toast from "react-hot-toast";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, setUser } = useContext(UserAuth);
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/logout`,
        {
          method: "POST",
          credentials: "include",
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Logout failed");
      }

      setUser(null);
      toast.success("Logout successful");
      navigate("/");
    } catch (error) {
      toast.error(error.message || "Failed to logout");
    }
  };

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
            <NavLink
              to="/dashboard"
              className={({ isActive }) => (isActive ? styles.activeLink : "")}
              onClick={closeMenu}
            >
              Home
            </NavLink>
            <NavLink
              to="/features"
              className={({ isActive }) => (isActive ? styles.activeLink : "")}
              onClick={closeMenu}
            >
              Features
            </NavLink>

            <NavLink
              to="/howitworks"
              className={({ isActive }) => (isActive ? styles.activeLink : "")}
              onClick={closeMenu}
            >
              How It Works
            </NavLink>
            <NavLink
              to="/faq"
              className={({ isActive }) => (isActive ? styles.activeLink : "")}
              onClick={closeMenu}
            >
              FAQ
            </NavLink>

            <div className={styles.mobileActions}>
              <Link
                to="/signin"
                className={styles.signupBtn}
                onClick={closeMenu}
              >
                SingIn
              </Link>
            </div>
          </div>

          <div className={styles.navActions}>
            {user ? (
              <button className={styles.logoutBtn} onClick={handleLogout}>
                Logout
              </button>
            ) : (
              <Link to="/signin" className={styles.signupBtn}>
                SignIn
              </Link>
            )}
          </div>
        </nav>
      </header>
    </>
  );
};
