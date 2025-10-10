import FadeInOnScroll from "../../FadeInOnScroll";
import styles from "./AwardsCard.module.css";

const AwardCard = ({ cardImage, year, name, desc }) => {
    return (<>
    <FadeInOnScroll>

        <div className={`${styles.cardContainer}`}>
            {/* <div style={{ backgroundImage: `url(${cardImage})` }} className={styles.cardImage} ></div> */}
            <div className={`${styles.imgContainer} img-container`}>
                <img src={cardImage} alt="" className={styles.cardImage} />
            </div>
            <span>{year}</span>
            <h3>{name}</h3>
            <p>{desc}</p>
        </div>
    </FadeInOnScroll>

    </>)
}

export default AwardCard;