import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation(); // gets current route

  useEffect(() => {
    // Scroll to top whenever the route changes
    window.scrollTo(0, 0);
  }, [pathname]);


  requestAnimationFrame(() => {
        ScrollTrigger.clearScrollMemory();
        ScrollTrigger.refresh();
    });

  return null; // no UI
}
