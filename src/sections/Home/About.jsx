import styles from "./About.module.css";
import aboutLeft from "./../../assets/images/about-left.png"
import aboutMiddle from "./../../assets/images/about-middle.png"
import aboutRight from "./../../assets/images/about-right.png"
import Paragraph from "../../components/ui/Paragraph";
import TitleCumTag from "../../components/ui/TitleCumTag";
import FadeInOnScroll from "../../FadeInOnScroll";



const About = () => {
    return (<>
        <section className="container">
            <div className={styles.about}>
                <FadeInOnScroll>
                    <div className={styles.aboutLeft}>

                        <h2>Interactive artist!</h2>
                        <div className={`${styles.leftImg} img-container`}>
                            <img src={aboutLeft} alt="about-left" />
                        </div>
                        <Paragraph firstLetter={`A`}
                            firstPara={`s a multidisciplinary freelancer passionate about creating iconic digital experiences `}
                            SecondPara={`through motion, typography, and creative coding for companies and agencies around the world.`}
                        />
                    </div>
                </FadeInOnScroll>
                    <div className={styles.aboutMiddle}>
                        <FadeInOnScroll>

                        <div>

                            <div className={`${styles.middleImg} img-container`}>
                                
                                <img src={aboutMiddle} alt="" />
                            </div>
                            <TitleCumTag title={`aRGOR-haereus`} tag={`Latest`} />
                            <Paragraph
                                firstPara={`Argor-Heraeus, the world’s largest provider of precious metals along the supply chain. Dive in and explore the Golden Link.`}
                                />
                        </div>
                        </FadeInOnScroll>

                                <FadeInOnScroll>
                        <ExploreBtn content={`Explore All Work`} />
                        </FadeInOnScroll>
                    </div>
                <div className={styles.aboutRight}>
                    <FadeInOnScroll>

                    <div className={`${styles.rightImg} img-container`}>
                        <img src={aboutRight} alt="" />
                    </div>
                    </FadeInOnScroll>

                    <h2>
                    <FadeInOnScroll>
                        Think, Create & Deliver
                    </FadeInOnScroll>
                        </h2>
                    <Paragraph firstLetter={`A`}
                        firstPara={` strong project is created by
                            deep collaboration. I design,
                            develop, and deliver websites that drive results and win awards.`}

                            SecondPara={`Like an artisan, I like to start from raw matter and give life to an iconic product that makes your brand stand out, starting from a Visual Strategy that guide the client’s vision to reality.`}
                    />
                </div>
            </div>
        </section>
    </>)
}

export default About;


const ExploreBtn = ({ content }) => {
    return (<>
        <div className={styles.middleButton}>
            <svg className={styles.btnIcon} width="112" height="3" viewBox="0 0 112 3" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="110" height="1" fill="currentColor" stroke="currentColor" strokeWidth="1" />
            </svg>

            <span className={styles.btnText}>
                {content}
            </span>
            <svg className={styles.btnIcon} width="122" height="38" viewBox="0 0 122 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 18.591L120.312 17.941M103.125 1.02698C105.875 6.66498 113.3 17.94 121 17.94C115.042 18.157 105.466 25.746 103.125 36.805" stroke="currentColor" strokeWidth="2" />
            </svg>

        </div>
    </>)
}