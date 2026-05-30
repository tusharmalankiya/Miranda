import Category from "../../components/ui/Category";
import styles from "./CategoriesSection.module.css";
import closedIcon from "./../../assets/images/aboutPage/closedIcon.png";
import openedIcon from "./../../assets/images/aboutPage/openedIcon.png";
import CardsSection from "./CardsSection";
import MainTitle from "../../components/ui/MainTitle";
import mainTitleImg from "./../../assets/images/aboutPage/mainTitle.png";
import { useRef } from "react";
import { useFadeInAnimation } from "../../hooks/useFadeInAnimation";

const CategoriesSection = () => {
    const container = useRef(null);
    useFadeInAnimation(container);

    return (<>
        <section ref={container} className="container">
            <div className={styles.mainTitleContainer}>
            <MainTitle mainTitleName="Featured Work" mainTitleImg={mainTitleImg} titleSpan={16} />
            </div>
            <div className={styles.container}>
                <Category categoryTitle="Year 2022" categoryImage={openedIcon} Component={CardsSection} status={true} />
                <Category categoryTitle="Year 2021" categoryImage={closedIcon} Component={CardsSection} status={false} />
                <Category categoryTitle="Year 2020" categoryImage={closedIcon} Component={CardsSection} status={false} />
                <Category categoryTitle="Year 2019" categoryImage={closedIcon} Component={CardsSection} status={false} />
            </div>
        </section>
    </>)
}

export default CategoriesSection;