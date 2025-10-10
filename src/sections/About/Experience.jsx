import MainTitle from "../../components/ui/MainTitle";
import styles from "./Experience.module.css";
import Paragraph from "./../../components/ui/Paragraph";

import ArrowOutward from "./../../assets/images/aboutPage/arrowOutward.svg";

import mainTitleImg2 from "./../../assets/images/aboutPage/mainTitle2.png";
import FadeInOnScroll from "../../FadeInOnScroll";

const Experience = () => {
    return (<>
        <section className="container">
            <div className={styles.experienceContainer}>
                <FadeInOnScroll>

                <aside>
                    <div className={styles.banner}>
                        <h3 className={styles.banner}>
                            work Experience
                        </h3>
                    </div>
                    <ExperienceCard
                        title="Looking for new opportunities!"
                        subtitle="Available from December 2021"
                        desc="Whether you're looking for an expert for a cool digital project - or have a full-time job opportunity, you can easily reach me by clicking here."
                    />
                    <ExperienceCard
                        title="Independent / Freelance"
                        subtitle="from 2017–2021"
                        desc="Whether you're looking for an expert for a cool digital project - or have a full-time job opportunity, you can easily reach me by clicking here."
                    />
                    <ExperienceCard
                        title="Awwwards Panel"
                        subtitle="from 2018–2021"
                        desc="Whether you're looking for an expert for a cool digital project - or have a full-time job opportunity, you can easily reach me by clicking here."
                        />
                </aside>
                        </FadeInOnScroll>

                        <FadeInOnScroll>
                <div className={styles.publicationContainer}>
                    <div className={`${styles.awardsMainTitle} mainTitleContainer`}>
                        <div className={styles.mainTitleContainer}>
                            <h2 className={styles.mainTitle}>
                                {`Publication`}
                            </h2>
                            <div className={`${styles.imgContainer} img-container`}>
                                <img src={mainTitleImg2} alt="mainTitleImg" />
                            </div>
                        </div>
                    </div>
                    {/* <MainTitle mainTitleName="Publication" mainTitleImg={mainTitleImg2} /> */}
                    <Publication pubName="Independent of  the Year Nominee" pubTitle="Awwwards - 2021" />
                    <Publication pubName="Lovers Magazine Interview" pubTitle="Lovers Magazine - 2021 " />
                    <Publication pubName="Awwwards Academy Course" pubTitle="Awwwards - 2020" />
                    <Publication pubName="50 Best World Designers / Devs" pubTitle="Daniel Eckler - 2020" />
                    <Publication pubName="Awwwards Live Jury Session #2" pubTitle="Awwwards - 2021" />
                    <Publication pubName="Codrops  Case Study" pubTitle="Codrops - 2021" />
                    <Publication pubName="Awwwards Live Jury Session #1" pubTitle="Awwwards - 2021" />
                    <Publication pubName="Scandinavian Color Trends" pubTitle="Muzli - 2020" />
                    <Publication pubName="Fathers of Type VOL.1" pubTitle="Medium - 2021" />
                </div>
                        </FadeInOnScroll>
            </div>
        </section>
    </>)
}

const Publication = ({ pubName, pubTitle }) => {
    return (<>

    <div className={styles.publicationFadeInContainer} >
        <FadeInOnScroll>

        <div className={styles.publication}>
            <p>{pubName}</p>
            <div className={styles.pubGoTo}>
                <span>{pubTitle} </span>
                <img src={ArrowOutward} alt="arrowOutward" />
            </div>
        </div>
        </FadeInOnScroll>
    </div>
    </>)
}

const ExperienceCard = ({ title, subtitle, desc }) => {
    return (<>

    <FadeInOnScroll>
        <div className={styles.expCardContainer}>
            <h4>{title}</h4>
            <span>{subtitle}</span>
            {/* <p>{desc}</p> */}
            <Paragraph SecondPara={desc} />
        </div>
    </FadeInOnScroll>
    </>)
}

export default Experience;