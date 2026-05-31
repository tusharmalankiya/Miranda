import firstImg from "./../../assets/images/1.png";
import secondImg from "./../../assets/images/2.png";
import thirdImg from "./../../assets/images/3.png";
import styles from "./AwardsSection.module.css";
import Paragraph from "./../../components/ui/Paragraph";
// import CountUp from "react-countup";
import { useRef } from "react";
import { useFadeInAnimation } from "../../hooks/useFadeInAnimation";
import AnimatedCounter from "../../components/AnimatedCounter";

const AwardsSection = () => {
    const container = useRef(null);
    useFadeInAnimation(container);

    return (<>
        <section ref={container} className="container">
            <div className={styles.awards}>

                <div className={styles.topAwardsRow}>
                    <div>
                        <h2 data-fade-in>The</h2>
                        <div data-fade-in className={`${styles.topRowImg1} img-container`}>
                            <img src={firstImg} alt="firstImg" />
                        </div>
                        <h2 data-fade-in>Pixel</h2>
                    </div>
                    <div data-fade-in className={`${styles.topRowImg2} img-container`}>
                        <img src={secondImg} alt="secondImg" />
                    </div>
                </div>
                <div className={styles.bottomAwardsRow}>

                    <div className={styles.leftAwardsBlock}>
                        <div className={`${styles.firstRow}`}>
                            <div data-fade-in className={`${styles.bottomRowImg1} img-container`}>

                                <img src={thirdImg} alt="" />
                            </div>
                            <h2 data-fade-in>Perfect</h2>
                        </div>
                        <div className={styles.secondRow}>
                            <div data-fade-in className={`${styles.Awardcard} ${styles.AwardcardType1}`}>
                                <span className={styles.num}>
                                    {/* <CountUp start={0} end={9} duration={2.5} enableScrollSpy={true} scrollSpyOnce={true} /> */}
                                    <AnimatedCounter end={9} padStart={1} />
                                </span>
                                <span className={styles.phrase}>site of the day</span>
                                <span className={styles.title}>awards</span>
                            </div>
                            <div data-fade-in className={`${styles.Awardcard} ${styles.AwardcardType2}`}>
                                <span className={styles.num}>
                                    {/* <CountUp start={0} end={1} duration={2.5} enableScrollSpy={true} scrollSpyOnce={true} /> */}
                                    <AnimatedCounter end={1} padStart={1} />
                                </span>
                                <span className={styles.phrase}>site of the month</span>
                                <span className={styles.title}>winners</span>
                            </div>
                            <div data-fade-in className={`${styles.Awardcard} ${styles.AwardcardType1}`}>
                                <span className={styles.num}>
                                    {/* <CountUp start={0} end={6} duration={2.5} enableScrollSpy={true} scrollSpyOnce={true} /> */}
                                    <AnimatedCounter end={6} padStart={1} />
                                </span>
                                <span className={styles.phrase}>fwa of the day</span>
                                <span className={styles.title}>awards</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.rightAwardsBlock}>
                        <span data-fade-in className={styles.mainTitle}>awwards</span>
                        <div data-fade-in className={`${styles.Awardcard} ${styles.AwardcardType2}`}>
                            <span className={styles.num}>
                                {/* <CountUp start={0} end={8} duration={2.5} enableScrollSpy={true} scrollSpyOnce={true} /> */}
                                <AnimatedCounter end={8} padStart={1} />
                            </span>
                            <span className={styles.phrase}>acclaimed</span>
                            <span className={styles.title}>mentions</span>
                        </div>
                        <Paragraph SecondPara={`Over the past 5+ years, I've teamed up with high-profile clients and partners.`} />
                        {/* <p>Over the past 5+ years, I've teamed up with high-profile clients and partners.</p> */}
                    </div>
                </div>
            </div>
        </section>
    </>)
}

export default AwardsSection;