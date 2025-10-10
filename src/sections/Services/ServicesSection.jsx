import styles from "./ServicesSection.module.css";
import Paragraph from "./../../components/ui/Paragraph";
import trophyImg from "./../../assets/images/services/trophy.png";
import xIcon from "./../../assets/images/services/x.svg";
import openedIcon from "./../../assets/images/aboutPage/openedIcon.png";
import { useEffect, useRef, useState } from "react";
import FadeInOnScroll from "../../FadeInOnScroll";

const ServicesSection = () => {
    return (<>
        <section className="container">
            <div className={styles.servicesContainer}>
                <aside>
                    <FadeInOnScroll>

                    <div className={`${styles.servicesImgContainer} img-container`}>
                        <img src={trophyImg} alt="img" />
                    </div>
                    </FadeInOnScroll>
                    <div className={styles.title}>

                        <img src={xIcon} alt="cross 1" />
                        <h3>Selected Services</h3>
                        <img src={xIcon} alt="cross 2" />
                    </div>
                    <Paragraph firstLetter={`A`}
                        firstPara={`s a multidisciplinary freelancer
            passionate about creating iconic
            digital experiences through motion,`}
                        SecondPara={`typography, and creative coding for companies and agencies around the world.`}
                    />
                </aside>
                <div className={styles.services}>
                    <ServiceCard num={`01`}
                        heading={`UI/UX Design`}
                        content={`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nulla dui, aliquam in faucibus vitae, pretium sed odio. Pellentesque id nisl hendrerit, aliquam dui vitae, mattis felis. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nulla dui, aliquam in faucibus vitae, pretium sed odio. Pellentesque id nisl hendrerit, aliquam dui vitae, mattis felis.`}
                        status={true}
                    />
                    <ServiceCard
                        num={`02`}
                        heading={`Brand Identity`}
                        content={`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nulla dui, aliquam in faucibus vitae, pretium sed odio. Pellentesque id nisl hendrerit, aliquam dui vitae, mattis felis. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nulla dui, aliquam in faucibus vitae, pretium sed odio. Pellentesque id nisl hendrerit, aliquam dui vitae, mattis felis.`}
                    />
                    <ServiceCard
                        num={`03`}
                        heading={`Logo Design`}
                        content={`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nulla dui, aliquam in faucibus vitae, pretium sed odio. Pellentesque id nisl hendrerit, aliquam dui vitae, mattis felis. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nulla dui, aliquam in faucibus vitae, pretium sed odio. Pellentesque id nisl hendrerit, aliquam dui vitae, mattis felis.`}
                    />
                    <ServiceCard
                        num={`04`}
                        heading={`Social Media`}
                        content={`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nulla dui, aliquam in faucibus vitae, pretium sed odio. Pellentesque id nisl hendrerit, aliquam dui vitae, mattis felis. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nulla dui, aliquam in faucibus vitae, pretium sed odio. Pellentesque id nisl hendrerit, aliquam dui vitae, mattis felis.`}
                    />
                </div>
            </div>
        </section>
    </>)
}

export default ServicesSection;


const ServiceCard = ({ num, heading, content, status = false }) => {
    const [isOpen, setIsOpen] = useState(status);
    const [height, setHeight] = useState(0);
    const contentRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            setHeight(contentRef.current.scrollHeight);
        } else {
            setHeight(0);
        }
    }, [isOpen]);

    return (<>

        <div className={styles.cardContainer}>
    <FadeInOnScroll>
            <div className={styles.cardHeadingContainer} onClick={() => setIsOpen((prev) => !prev)}>
                <span className={styles.num}>{num}</span>
                <div className={styles.cardHeading}>
                    <h2>{heading}</h2>
                    <img src={openedIcon} alt="icon"
                        className={isOpen ? styles.rotateDown : styles.rotateUp}
                    />
                </div>
            </div>
            <div
                ref={contentRef}
                className={styles.cardContent}
                style={{
                    maxHeight: `${height}px`,
                    opacity: isOpen ? 1 : 0,
                    paddingBottom: isOpen ? "1vw" : "0",
                }}
                >
                <p>{content}</p>
            </div>
                </FadeInOnScroll>
        </div>

    </>)
}