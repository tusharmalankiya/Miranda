import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedCounter({
    end,
    duration = 2.5,
    padStart = 2,
    className = ""
}) {
    const counterRef = useRef(null);

    useGSAP(() => {
        const obj = { value: 0 };

        gsap.to(obj, {
            value: end,
            duration,
            ease: "power2.out",

            scrollTrigger: {
                trigger: counterRef.current,
                start: "top 90%",
                once: true,
            },

            onUpdate: () => {
                if (!counterRef.current) return;

                counterRef.current.textContent = Math.round(obj.value)
                    .toString()
                    .padStart(padStart, "0");
            },
        });
    });

    return (
        <span ref={counterRef} className={className}>
            {"0".repeat(padStart)}
        </span>
    );
}