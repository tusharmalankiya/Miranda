import styles from "./About.module.css";
import aboutLeft from "./../../assets/images/about-left.png"
import aboutMiddle from "./../../assets/images/about-middle.png"
import aboutRight from "./../../assets/images/about-right.png"
import FrontArrow from "./../../assets/images/frontArraw.svg"
import BackArrow from "./../../assets/images/backArraw.svg"
import Paragraph from "../../components/ui/Paragraph";
import TitleCumTag from "../../components/ui/TitleCumTag";


const About = () => {
    return (<>
        <section className="container">
            <div className={styles.about}>
                <div className={styles.aboutLeft}>
                    <h2>Interactive artist!</h2>
                    <div className="img-container">
                        <img src={aboutLeft} alt="about-left" />
                    </div>
                    <Paragraph firstLetter={`A`}
                        firstPara={`s a multidisciplinary freelancer passionate about creating iconic digital experiences `}
                        SecondPara={`through motion, typography, and creative coding for companies and agencies around the world.`}
                    />
                </div>
                <div className={styles.aboutMiddle}>
                    <div>
                        <div className="img-container">
                            <img src={aboutMiddle} alt="" />
                        </div>
                        <TitleCumTag title={`aRGOR-haereus`} tag={`Latest`} />
                        <Paragraph
                            firstPara={`Argor-Heraeus, the world’s largest provider of precious metals along the supply chain. Dive in and explore the Golden Link.`}
                        />
                    </div>
                    <div className={styles.middleButton}>
                        <img src={BackArrow} alt="" />
                        <span>
                            Explore All Work
                        </span>
                        <img src={FrontArrow} alt="" />
                    </div>
                </div>
                <div className={styles.aboutRight}>
                    <div className="img-container">
                        <img src={aboutRight} alt="" />
                    </div>
                    <h2>Think, Create & Deliver</h2>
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