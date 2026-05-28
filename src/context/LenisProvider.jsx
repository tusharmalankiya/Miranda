import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { LenisContext } from "./LenisContext";


const LenisProvider = ({ children }) => {
  const lenisRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
     const lenis = new Lenis({
      // smooth: true,
      autoRaf: true,
      // lerp: 0.1,
      duration: 1.5,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
    });

    lenisRef.current = lenis;

    const loop = (time) => {
      lenis.raf(time);
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      lenis.destroy();
    };
  }, []);

  // 🔥 controls
  const start = () => lenisRef.current?.start();
  const stop = () => lenisRef.current?.stop();
  const scrollTo = (target, options) =>
    lenisRef.current?.scrollTo(target, options);

  return (
    <LenisContext.Provider value={{ start, stop, scrollTo }}>
      {children}
    </LenisContext.Provider>
  );
}

export default LenisProvider;