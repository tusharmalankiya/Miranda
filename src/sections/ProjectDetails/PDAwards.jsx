import styles from "./PDAwards.module.css";
import trophyImg from "./../../assets/images/project-details/trophy.png";
import FadeInOnScroll from "../../FadeInOnScroll";

const PDAwards = () => {
    return (<>
        <div className="container">
            <div className={styles.awardsContainer}>
                <FadeInOnScroll>

                <aside>
                    <div className={`${styles.imgContainer} img-container`}>
                        <img src={trophyImg} alt="trophy" />
                    </div>
                </aside>
                </FadeInOnScroll>
                <div className={styles.awardCardsContainer}>
                    <AwardCard
                        title={`List Of Awards`}
                        awards={[
                            "Awwwards - Site of the Day",
                            "Awwwards - Developer Award",
                            "Awwwards - Mobile Excellence",
                            "The FWA - Website of the Day",
                            "CSSDA - Website of the Day"
                        ]}
                    />
                    <AwardCard
                        title={`Credits`}
                        awards={[
                            "Niccolò Miranda – Design, Dev",
                            "Marius Ballot – WebGL Dev",
                        ]}
                    />
                    <AwardCard
                        title={`PublicatiOns`}
                        awards={[
                            "Communication Arts  – Webpicks",
                            "Codrops – Roundup #16",
                            "Codrops  – Site of the Week",
                            "Typewolf – SOTD",
                            "Webdesigner Depot – Essentials"
                        ]}
                    />
                </div>
            </div>
        </div>
    </>)
}

export default PDAwards;


const AwardCard = ({ title, awards }) => {
    return (<>
    <FadeInOnScroll>

        <div className={styles.CardContainer}>
            <div>
                <h2>{title}</h2>
            </div>
            {awards.map((text, index) => (
                <span key={index}>{text}</span>
            ))}
        </div>
            </FadeInOnScroll>
    </>)
}