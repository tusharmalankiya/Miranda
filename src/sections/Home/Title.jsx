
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
        if (!document.fonts?.status) return;

        const run = async () => {
            await document.fonts.ready;

            let split = SplitText.create("h1", { type: "chars" });

            gsap.from(split.chars, {
                // <- selector text, scoped to this component!
                opacity: 0,
                y: 300,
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