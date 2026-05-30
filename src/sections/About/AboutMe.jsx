import styles from "./AboutMe.module.css";
import aboutMeImg from "./../../assets/images/aboutPage/aboutMe.png";
import Paragraph from "./../../components/ui/Paragraph";
import { useRef } from "react";
import { useCharJumpAnimation } from "../../hooks/useCharJumpAnimation";
import { useFadeInAnimation } from "../../hooks/useFadeInAnimation";

const AboutMe = () => {
    const jumpText = useRef(null);
    const container = useRef(null);
    useFadeInAnimation(container);
    useCharJumpAnimation(jumpText);

    return (<>
        <section ref={container} className="container">
            <div className={styles.aboutMeContainer}>
                <aside>
                    <div className={styles.titleContainer}>
                        <h1 ref={jumpText}>About Me!</h1>
                    </div>
                    <Paragraph SecondPara={`With 5+ years of experience and Amsterdam-based independent Designer  and Developer with focus on Art direction, Motion and Branding.`} />
                    {/* <p>With 5+ years of experience and Amsterdam-based independent Designer  and Developer with focus on Art direction, Motion and Branding.</p> */}
                </aside>
                <div data-fade-in className={styles.imgContainer}>
                    <img src={aboutMeImg} alt="about-me-img" />
                </div>
            </div>
        </section>
    </>)
}

export default AboutMe;