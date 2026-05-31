// import MainTitle from "../../components/ui/MainTitle";
// import CountUp from "react-countup";
import styles from "./Clients.module.css";
import { useRef } from "react";
import { useFadeInAnimation } from "../../hooks/useFadeInAnimation";
import AnimatedCounter from "../../components/AnimatedCounter";

const Clients = () => {
    const container = useRef(null);
    useFadeInAnimation(container);

    return (<>
        <section ref={container} className="container">
            <div className={styles.titleContainer}>
                <div data-fade-in className={`${styles.awardsMainTitle}`}>
                    <div className={styles.mainTitleContainer}>
                        <h2 className={styles.mainTitle}>
                            Clients & Partners
                        </h2>
                        <span className={`${styles.mainTitle} ${styles.num}`}>
                            {/* (0<CountUp
                                start={0}
                                end={6}
                                duration={3}
                                enableScrollSpy={true}
                                scrollSpyOnce={true} />) */}
                                (
                                    <AnimatedCounter
                                    end={6}
                                    duration={3}
                                    />
                                )
                        </span>
                    </div>
                </div>
                {/* <MainTitle mainTitleName="Clients & Partners" titleSpan="(06)" /> */}
                <div className={styles.cardsContainer}>
                    <div data-fade-in className={styles.cardContainer}>
                        <h3>
                            {/* <CountUp
                                start={0}
                                end={1}
                                duration={2}
                                enableScrollSpy={true} 
                                scrollSpyOnce={true}
                            /> */}
                            <AnimatedCounter end={1} duration={2} padStart={1} />
                        </h3>
                        <h4>Prada</h4>
                    </div>
                    <div data-fade-in className={styles.cardContainer}>
                        <h3>
                            {/* <CountUp
                                start={0}
                                end={2}
                                duration={2}
                                enableScrollSpy={true}
                                scrollSpyOnce={true}
                            /> */}
                            <AnimatedCounter end={2} duration={2} padStart={1} />

                        </h3>
                        <h4>Awwwards</h4>
                    </div>
                    <div data-fade-in className={styles.cardContainer}>
                        <h3>
                            {/* <CountUp
                                start={0}
                                end={3}
                                duration={2}
                                enableScrollSpy={true}
                                scrollSpyOnce={true}
                            /> */}
                            <AnimatedCounter end={3} duration={2} padStart={1} />
                        </h3>
                        <h4>AKQA</h4>
                    </div>
                    <div data-fade-in className={styles.cardContainer}>
                        {/* <h3>1</h3> */}
                        <h4>And Many More</h4>
                    </div>
                </div>
            </div>
        </section>
    </>)
}

export default Clients;