import firstImg from "./../../assets/images/1.png";
import secondImg from "./../../assets/images/2.png";
import thirdImg from "./../../assets/images/3.png";
import styles from "./AwardsSection.module.css";
import Paragraph from "./../../components/ui/Paragraph";
import FadeInOnScroll from "../../FadeInOnScroll";

const AwardsSection = () => {
    return (<>
        <section className="container">
            <div className={styles.awards}>

                <FadeInOnScroll>
                    <div className={styles.topAwardsRow}>
                        <div>
                            <h2>The</h2>
                            <div className={`${styles.topRowImg1} img-container`}>
                                <img src={firstImg} alt="firstImg" />
                            </div>
                            <h2>Pixel</h2>
                        </div>
                        <div className={`${styles.topRowImg2} img-container`}>
                            <img src={secondImg} alt="secondImg" />
                        </div>
                    </div>
                </FadeInOnScroll>
                <div className={styles.bottomAwardsRow}>

                    <div className={styles.leftAwardsBlock}>
                        <FadeInOnScroll>
                            <div className={`${styles.firstRow}`}>
                                <div className={`${styles.bottomRowImg1} img-container`}>

                                    <img src={thirdImg} alt="" />
                                </div>
                                <h2>Perfect</h2>
                            </div>
                        </FadeInOnScroll>
                        <FadeInOnScroll>

                            <div className={styles.secondRow}>
                                <div className={`${styles.Awardcard} ${styles.AwardcardType1}`}>
                                    <span className={styles.num}>9</span>
                                    <span className={styles.phrase}>site of the day</span>
                                    <span className={styles.title}>awards</span>
                                </div>
                                <div className={`${styles.Awardcard} ${styles.AwardcardType2}`}>
                                    <span className={styles.num}>1</span>
                                    <span className={styles.phrase}>site of the month</span>
                                    <span className={styles.title}>winners</span>
                                </div>
                                <div className={`${styles.Awardcard} ${styles.AwardcardType1}`}>
                                    <span className={styles.num}>6</span>
                                    <span className={styles.phrase}>fwa of the day</span>
                                    <span className={styles.title}>awards</span>
                                </div>
                            </div>
                        </FadeInOnScroll>
                    </div>

                    <div className={styles.rightAwardsBlock}>
                        <FadeInOnScroll>

                            <span className={styles.mainTitle}>awwards</span>
                            <div className={`${styles.Awardcard} ${styles.AwardcardType2}`}>
                                <span className={styles.num}>8</span>
                                <span className={styles.phrase}>acclaimed</span>
                                <span className={styles.title}>mentions</span>
                            </div>
                        </FadeInOnScroll>
                        <Paragraph SecondPara={`Over the past 5+ years, I've teamed up with high-profile clients and partners.`} />
                        {/* <p>Over the past 5+ years, I've teamed up with high-profile clients and partners.</p> */}
                    </div>
                </div>
            </div>
        </section>
    </>)
}

export default AwardsSection;