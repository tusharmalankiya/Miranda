import styles from "./AwardsCard.module.css";

const AwardCard = ({ cardImage, year, name, desc }) => {
    return (<>
        <div className={`${styles.cardContainer}`}>
            {/* <div style={{ backgroundImage: `url(${cardImage})` }} className={styles.cardImage} ></div> */}
            <img src={cardImage} alt="" className={styles.cardImage} />
            <span>{year}</span>
            <h3>{name}</h3>
            <p>{desc}</p>
        </div>

    </>)
}

export default AwardCard;