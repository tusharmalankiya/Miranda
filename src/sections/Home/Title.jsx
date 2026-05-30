
import FadeInOnScroll from "../../FadeInOnScroll";
import { gsap } from "gsap";

import { SplitText } from "gsap/SplitText";

import styles from "./Title.module.css";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, SplitText);


const Title = () => {
    const container = useRef();

    useGSAP(() => {

        gsap.set("h1", {opacity: 0});
        
        if (!document.fonts?.status) return;
        
        const run = async () => {
            await document.fonts.ready;
            
            gsap.set("h1", {opacity: 1});
            let split = SplitText.create("h1", { type: "chars" });

            gsap.fromTo(split.chars, { opacity: 0, y: 300 }, {
                // <- selector text, scoped to this component!
                opacity: 1,
                y: 0,
                ease: "back",
                duration: 1,
                stagger: 0.2
            });
        }

        run();

    }, {
        scope: container
    })

    return (<>
        <section className="container">
            <FadeInOnScroll>
                <div ref={container} className={styles.titleContainer}>
                    <h1>Miranda</h1>

                </div>
            </FadeInOnScroll>
        </section>
    </>)
}

export default Title;