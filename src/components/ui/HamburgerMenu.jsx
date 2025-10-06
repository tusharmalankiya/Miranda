import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./HamburgerMenu.module.css";

export default function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);

  // Close the menu after clicking a link
  const handleLinkClick = () => setIsOpen(false);

  return (
    <div className={styles.menuWrapper}>
      {/* Hamburger button */}
      <button
        className={`${styles.hamburger} ${isOpen ? styles.active : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        <span className={`${styles.line} ${styles.line1}`}></span>
        <span className={`${styles.line} ${styles.line2}`}></span>
      </button>

      {/* Overlay Menu */}
      <div className={`${styles.menuOverlay} ${isOpen ? styles.open : ""}`}>
        <ul>
          <li>
            <Link to="/" onClick={handleLinkClick}>Home</Link>
          </li>
          <li>
            <Link to="/about" onClick={handleLinkClick}>About</Link>
          </li>
          <li>
            <Link to="/work" onClick={handleLinkClick}>Work</Link>
          </li>
          <li>
            <Link to="/services" onClick={handleLinkClick}>Services</Link>
          </li>
          <li>
            <Link to="/project-details" onClick={handleLinkClick}>Project-Details</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
