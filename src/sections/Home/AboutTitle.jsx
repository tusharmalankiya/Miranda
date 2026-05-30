import { useRef } from "react";
import styles from "./AboutTitle.module.css";
import { useFadeInAnimation } from "../../hooks/useFadeInAnimation";

const AboutTitle = () => {
    const container = useRef(null);

    useFadeInAnimation(container);

    return (<>
        <div ref={container} className="container">
            <div className={styles.banner}>
                <h2 data-fade-in>
                An Interactive Artist, Art Director, Creative Developer Based in Amsterdam, Nc
                </h2>
            </div>
        </div>
    </>)
}

export default AboutTitle;