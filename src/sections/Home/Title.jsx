import { gsap } from "gsap";

import { SplitText } from "gsap/SplitText";

import styles from "./Title.module.css";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { useCharJumpAnimation } from "../../hooks/useCharJumpAnimation";

gsap.registerPlugin(useGSAP, SplitText);


const Title = () => {
    const jumpText = useRef(null);

    useCharJumpAnimation(jumpText);
    // const container = useRef();

    // useGSAP(() => {
    //     gsap.set("h1", { opacity: 0 });

    //     if (!document.fonts?.status) return;

    //     const run = async () => {
    //         await document.fonts.ready;

    //         let split = SplitText.create("h1", { type: "chars" });

    //         gsap.set("h1", { opacity: 1 });

    //         gsap.fromTo(split.chars, { opacity: 0, y: 300 }, {
    //             // <- selector text, scoped to this component!
    //             opacity: 1,
    //             y: 0,
    //             ease: "back",
    //             duration: 1,
    //             stagger: 0.2
    //         });
    //     }

    //     run();

    // }, {
    //     scope: container
    // })

    return (<>
        <section className="container">
            <div className={styles.titleContainer}>
                <h1 ref={jumpText}>Miranda</h1>
            </div>
        </section>
    </>)
}

export default Title;