import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./HamburgerMenu.module.css";
import FadeInOnScroll from "../../FadeInOnScroll";
import { useLenis } from "../../hooks/useLenis";

export default function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const {stop, start} = useLenis();

  const [hoveredIndex, setHoveredIndex] = useState(null);
  
  useEffect(()=>{
    if(isOpen){
      stop();
    }else{
      start();
    }
  }, [isOpen, start, stop])

  const menuItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Work", path: "/work" },
    { label: "Services", path: "/services" },
    { label: "Project-Details", path: "/project-details" },
  ];

  // Close the menu after clicking a link
  const handleLinkClick = () => setIsOpen(false);

  return (<>
    <div className={styles.menuWrapper}>
      {/* Hamburger button */}
      {/* <FadeInOnScroll> */}
      <button
        className={`${styles.hamburger} ${isOpen ? styles.active : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >

        <span className={`${styles.line} ${styles.line1}`}></span>
        <span className={`${styles.line} ${styles.line2}`}></span>
      </button>
        {/* </FadeInOnScroll> */}
    </div>

    {/* Overlay Menu */}
    <div className={`${styles.menuOverlay} ${isOpen ? styles.open : ""}`}>
      <ul>
      {menuItems.map((item, index) => (
        <li key={index}>
          <div
            className={`${styles.menuItem} ${hoveredIndex !== null && hoveredIndex !== index ? styles.otherHovered : ""
              }`}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <Link to={item.path} onClick={handleLinkClick}>
              {item.label}
            </Link>
          </div>
        </li>
      ))}
        {/* <li>
          <div className={styles.menuItem}>
            <Link to="/" onClick={handleLinkClick} >Home</Link>
            </div>
            </li>
            <li>
          <div className={styles.menuItem}>
          <Link to="/about" onClick={handleLinkClick}>About</Link>
          </div>
        </li>
        <li>
          <div className={styles.menuItem}>
          
          <Link to="/work" onClick={handleLinkClick}>Work</Link>
          </div>
          </li>
          <li>
          <div className={styles.menuItem}>
          
          <Link to="/services" onClick={handleLinkClick}>Services</Link>
          </div>
        </li>
        <li>
        <div className={styles.menuItem}>
            <Link to="/project-details" onClick={handleLinkClick}>Project-Details</Link>
          </div>
          </li> */}
      </ul>
    </div>
  </>
  );
}
