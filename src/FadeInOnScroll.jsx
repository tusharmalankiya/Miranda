import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FadeInOnScroll = ({ children, duration = 1 }) => {
  const el = useRef();

  useEffect(() => {
    const anim = gsap.fromTo(
      el.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el.current,
          start: "top 80%", // when top of element hits 80% of viewport
          toggleActions: "play none none reverse", // play when enters, reverse when leaves
        },
      }
    );

     setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);
    
    return () => {
      anim.kill();
    };

  }, [duration]);

  return <div ref={el}>{children}</div>;
};

export default FadeInOnScroll;
