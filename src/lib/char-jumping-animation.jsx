import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function charJumpingAnimation(el) {
    // const elements = container.querySelectorAll("[data-char-jump]");

    let split = SplitText.create(el, { type: "chars" });
    gsap.set(el, { opacity: 1 });

    gsap.fromTo(split.chars, { opacity: 0, y: 300 }, {
        // <- selector text, scoped to this component!
        opacity: 1,
        y: 0,
        ease: "back",
        duration: 1,
        stagger: 0.2,
        scrollTrigger:{
            start: "top 80%"
        }
    });

//     ScrollTrigger.create({
//     trigger: el,
//     start: "top 80%",
//     onEnter: () => tween.restart(),
//     onEnterBack: () => tween.restart()
//   });
    
}