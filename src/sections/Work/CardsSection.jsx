import styles from "./CardsSection.module.css";
import card1Img from "./../../assets/images/work/card1.png";
import card2Img from "./../../assets/images/work/card2.png";
import card3Img from "./../../assets/images/work/card3.png";
import card4Img from "./../../assets/images/work/card4.png";
import card5Img from "./../../assets/images/work/card5.png";
import card6Img from "./../../assets/images/work/card6.png";
import card7Img from "./../../assets/images/work/card7.png";
import card8Img from "./../../assets/images/work/card8.png";
import FadeInOnScroll from "../../FadeInOnScroll";

const CardsSection = () => {
    return (<>
        <div className={styles.cardsContainer}>
            <Card
                cardImage={card1Img}
                cardNum={`01`}
                cardTitle={`Corporate, Digital`}
                cardHeading={`argor  heraeus`}
                cardContent={`Argor-Heraeus, the world’s largest provider of precious metals along the supply chain. Dive in and explore the Golden Link.`}
            />
            <Card
                cardImage={card2Img}
                cardNum={`02`}
                cardTitle={`Ecommerce, Fashion`}
                cardHeading={`prada`}
                cardContent={`Prada Employees online store is an eCommerce outlet gathering previous Prada's collection seasons on a minimalist-based design.`}
            />
            <Card
                cardImage={card3Img}
                cardNum={`03`}
                cardTitle={`NFT, Digital`}
                cardHeading={`the books of Ye`}
                cardContent={`The Books of Ye is a conceptual NFT web experience depicting the five Books of Moses, in which each instance of God is replaced with Ye .`}
            />
            <Card
                cardImage={card4Img}
                cardNum={`04`}
                cardTitle={`Digital, Portfolio`}
                cardHeading={`om swami`}
                cardContent={`Om Swami is a spiritual leader,
bestselling author and serial entrepreneur who resides in the Himalayan foothills.`}
            />
            <Card
                cardImage={card5Img}
                cardNum={`05`}
                cardTitle={`Corporate, Digital`}
                cardHeading={`thinkers`}
                cardContent={`Argor-Heraeus, the world’s largest provider of precious metals along the supply chain. Dive in and explore the Golden Link.`}
            />
            <Card
                cardImage={card6Img}
                cardNum={`06`}
                cardTitle={`Corporate, Digital`}
                cardHeading={`sal parasuco`}
                cardContent={`Prada Employees online store is an eCommerce outlet gathering previous Prada's collection seasons on a minimalist-based design.`}
            />
            <Card
                cardImage={card7Img}
                cardNum={`07`}
                cardTitle={`Ecommerce, Digital`}
                cardHeading={`aquerone`}
                cardContent={`The Books of Ye is a conceptual NFT web experience depicting the five Books of Moses, in which each instance of God is replaced with Ye .`}
            />
            <Card
                cardImage={card8Img}
                cardNum={`08`}
                cardTitle={`Digital, Portfolio`}
                cardHeading={`the hiring chain`}
                cardContent={`The Hiring Chain is a campaign website established to hire people with Down Syndrome and helping them to find a job.`}
            />
        </div>
    </>)
}

export default CardsSection;

const Card = ({ cardImage, cardNum, cardTitle, cardHeading, cardContent }) => {
    return (<>
    <FadeInOnScroll>

        <div className={styles.cardContainer}>
            <div className={`${styles.cardImgContainer} img-container`}>
                <img src={cardImage} alt="card image" />
            </div>
            <div className={styles.contentContainer}>
                <div className={styles.top}>
                    <h3>{cardNum}</h3>
                    <p>{cardTitle}</p>
                </div>
                {/* <div> */}

                <h2>{cardHeading}</h2>
                <p>{cardContent}</p>
                {/* </div> */}
            </div>
        </div>
    </FadeInOnScroll>
    </>)
}