import styles from "./Awards.module.css";
import mainTitleImg from "./../../assets/images/aboutPage/mainTitle.png";
import cardImg1 from "./../../assets/images/aboutPage/card1.png";
import cardImg2 from "./../../assets/images/aboutPage/card2.png";
import cardImg3 from "./../../assets/images/aboutPage/card3.png";
import cardImg4 from "./../../assets/images/aboutPage/card4.png";
import cardImg5 from "./../../assets/images/aboutPage/card5.png";
import cardImg6 from "./../../assets/images/aboutPage/card6.png";

import AwardCard from "../../components/ui/AwardCard";
import Category from "../../components/ui/Category";
import MainTitle from "../../components/ui/MainTitle";
import FadeInOnScroll from "../../FadeInOnScroll";

const Awards = () => {
    return (<>
        <section className="container">
            <FadeInOnScroll>

                <MainTitle mainTitleName="selected work" mainTitleImg={mainTitleImg} titleSpan="(06)" />
            </FadeInOnScroll>


            <div className={styles.categoriesContainer}>
                <Category
                    categoryTitle="awwards"
                    categorySubTitle={`It recognize the talent of the best web designers, developers & agencies.`}
                    Component={AwardCardsSection}
                    status={true}
                />
                <Category categoryTitle="The Fwa" Component={AwardCardsSection} />
                <Category categoryTitle="conneslions" Component={AwardCardsSection} />
                <Category categoryTitle="DDA" Component={AwardCardsSection} />
            </div>

        </section>
    </>)
}

export default Awards;


const AwardCardsSection = () => {
    return (<>
        <FadeInOnScroll>

            <div className={styles.awardCardsContainer}>
                <AwardCard
                    cardImage={cardImg1}
                    year={`2020`}
                    name={'chiara luzzana'}
                    desc={`Site of the Day, Dev Award, Mobile Excellence`} />

                <AwardCard
                    cardImage={cardImg2}
                    year={`2020`}
                    name={'loftgarten'}
                    desc={`Site of the Day, Dev Awards, Mobile Excellence`} />

                <AwardCard
                    cardImage={cardImg3}
                    year={`2020`}
                    name={'deplace maison'}
                    desc={`SOTM Nominee, SOTD, Dev Award, Mobile Excellence`} />

                <AwardCard
                    cardImage={cardImg4}
                    year={`2020`}
                    name={'edoardo-smerilli'}
                    desc={`Site of the Day, Dev Award, Mobile of the Week`} />

                <AwardCard
                    cardImage={cardImg5}
                    year={`2021`}
                    name={'sal-parasuco'}
                    desc={`Site of the Day, Dev Award, Mobile Excellence`} />

                <AwardCard
                    cardImage={cardImg6}
                    year={`2021`}
                    name={'the hiring chain'}
                    desc={`Site of the Day, Dev Award, Mobile Excellence`} />
            </div>
        </FadeInOnScroll>
    </>)
}