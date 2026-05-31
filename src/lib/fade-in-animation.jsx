import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function fadeInAnimation(container) {
    // const elements = container.querySelectorAll("[data-fade-in");
    const elements = gsap.utils.toArray(
        container.querySelectorAll("[data-fade-in]")
    );

    gsap.set(elements, {
        opacity: 0,
        y: 50
    });

    ScrollTrigger.batch(elements, {
        start: "top bottom",
        end: "bottom top",
        once: true,
        // markers: true,

        onEnter: (batch) => {
            gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 0.85,
                ease: "power2.out",
                stagger: 0.15
            });
        }
    });

    setTimeout(() => {
            ScrollTrigger.refresh();
        }, 500);

    // elements.forEach((el) => {
        // gsap.fromTo(
        //     elements,
        //     { opacity: 0, y: 50 },
        //     {
        //         opacity: 1,
        //         y: 0,
        //         duration: 1,
        //         ease: "power2.out",
        //         stagger: 0.07,
        //         scrollTrigger: {
        //             trigger: elements,
        //             start: "top 92%", // when top of element hits 80% of viewport
        //             // end: "bottom bottom",
        //             toggleActions: "play none none none", // play when enters, reverse when leaves
        //         },
        //     }
        // );
    // })
}