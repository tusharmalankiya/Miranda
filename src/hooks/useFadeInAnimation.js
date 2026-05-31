import { useGSAP } from "@gsap/react";
import { fadeInAnimation } from "../lib/fade-in-animation";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useFadeInAnimation(ref) {
    useGSAP(() => {
        if (!ref.current) return;
        if (!document.fonts?.status) return;

        const run = async () => {
            await document.fonts.ready;

            fadeInAnimation(ref.current);
        }

        run();

        return () => {
            ScrollTrigger.getAll().forEach(st => st.kill());
        };
    }, {
        scope: ref
    })
}