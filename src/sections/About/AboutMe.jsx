import styles from "./AboutMe.module.css";
import aboutMeImg from "./../../assets/images/aboutPage/aboutMe.png";

const AboutMe = () => {
    return (<>
        <section className="container">
            <div className={styles.aboutMeContainer}>
                <aside>
                    <h1>About Me!</h1>
                    <p>With 5+ years of experience and Amsterdam-based independent Designer  and Developer with focus on Art direction, Motion and Branding.</p>
                </aside>
                <img src={aboutMeImg} alt="about-me-img" />
            </div>
        </section>
    </>)
}

export default AboutMe;