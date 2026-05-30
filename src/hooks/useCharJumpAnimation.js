import { useGSAP } from "@gsap/react";
import { charJumpingAnimation } from "../lib/char-jumping-animation";
import gsap from "gsap";

export function useCharJumpAnimation(ref) {
    useGSAP(() => {
        if (!ref.current) return;

        gsap.set(ref.current, { opacity: 0 });

        if (!document.fonts?.status) return;

        const run = async () => {
            await document.fonts.ready;

            charJumpingAnimation(ref.current);
        }
        
        run();


    }, {
        scope: ref
    })
}