// import MainTitle from "../../components/ui/MainTitle";
import FadeInOnScroll from "../../FadeInOnScroll";
import styles from "./Clients.module.css";

const Clients = () => {
    return (<>
        <section className="container">

            <div className={styles.titleContainer}>
                    <div className={`${styles.awardsMainTitle}`}>
                <FadeInOnScroll>
                        <div className={styles.mainTitleContainer}>
                            <h2 className={styles.mainTitle}>
                                Clients & Partners
                            </h2>
                            <span className={`${styles.mainTitle} ${styles.num}`}>(06)</span>
                        </div>
                </FadeInOnScroll>
                    </div>
                {/* <MainTitle mainTitleName="Clients & Partners" titleSpan="(06)" /> */}
                <FadeInOnScroll>

                <div className={styles.cardsContainer}>
                    <div className={styles.cardContainer}>
                        <h3>1</h3>
                        <h4>Prada</h4>
                    </div>
                    <div className={styles.cardContainer}>
                        <h3>2</h3>
                        <h4>Awwwards</h4>
                    </div>
                    <div className={styles.cardContainer}>
                        <h3>3</h3>
                        <h4>AKQA</h4>
                    </div>
                    <div className={styles.cardContainer}>
                        {/* <h3>1</h3> */}
                        <h4>And Many More</h4>
                    </div>
                </div>
                </FadeInOnScroll>
            </div>
        </section>
    </>)
}

export default Clients;