import FadeInOnScroll from "../../FadeInOnScroll";
import styles from "./GetInTouchSection.module.css";

const GetInTouchSection = () => {
    return (
        <section className="container">
            {/* <FadeInOnScroll> */}

            <div className={styles.sectionContainer}>
                <div className={styles.bannerWrapper}>
                    <div className={styles.bannerTrack}>
                        <div className={styles.bannerContent}>
                            <span className={styles.type1AD}>Let’s create something together</span>
                            <span className={styles.type2AD}>email me</span>
                            <span className={styles.type1AD}>Let’s create something together</span>
                            <span className={styles.type2AD}>email me</span>
                        </div>
                        <div className={styles.bannerContent}>
                            <span className={styles.type1AD}>Let’s create something together</span>
                            <span className={styles.type2AD}>email me</span>
                            <span className={styles.type1AD}>Let’s create something together</span>
                            <span className={styles.type2AD}>email me</span>
                        </div>
                    </div>
                </div>
            </div>
            {/* </FadeInOnScroll> */}
        </section>
    );
};

export default GetInTouchSection;
