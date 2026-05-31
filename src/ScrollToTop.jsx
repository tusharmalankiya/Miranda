import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLenis } from "./hooks/useLenis";

export default function ScrollToTop() {
  const { pathname } = useLocation(); // gets current route
  const {scrollTo } = useLenis();

  useEffect(() => {
    // Scroll to top whenever the route changes
    // window.scrollTo(0, 0);
     scrollTo(0, {
        immediate: true,
        force: true
    });

  
    requestAnimationFrame(() => {
          ScrollTrigger.clearScrollMemory();
          ScrollTrigger.refresh();
      });
    
  }, [pathname, scrollTo]);



  return null; // no UI
}
