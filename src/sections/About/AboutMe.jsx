import styles from "./AboutMe.module.css";
import aboutMeImg from "./../../assets/images/aboutPage/aboutMe.png";
import Paragraph from "./../../components/ui/Paragraph";

const AboutMe = () => {
    return (<>
        <section className="container">
            <div className={styles.aboutMeContainer}>
                <aside>
                    <div className={styles.titleContainer}>
                        <h1>About Me!</h1>
                    </div>
                    <Paragraph SecondPara={`With 5+ years of experience and Amsterdam-based independent Designer  and Developer with focus on Art direction, Motion and Branding.`} />
                    {/* <p>With 5+ years of experience and Amsterdam-based independent Designer  and Developer with focus on Art direction, Motion and Branding.</p> */}
                </aside>
                <div className={styles.imgContainer}>
                    <img src={aboutMeImg} alt="about-me-img" />
                </div>
            </div>
        </section>
    </>)
}

export default AboutMe;