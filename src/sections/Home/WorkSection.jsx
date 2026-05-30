import styles from "./WorkSection.module.css";

import workImg1 from "./../../assets/images/work/1.png";
import workImg2 from "./../../assets/images/work/2.png";
import Paragraph from "../../components/ui/Paragraph";
import TitleCumTag from "../../components/ui/TitleCumTag";
import { useRef } from "react";
import { useFadeInAnimation } from "../../hooks/useFadeInAnimation";

const WorkSection = () => {
    const container = useRef(null);
    useFadeInAnimation(container);

    return (<>
        <section ref={container} className="container">
            <div className={styles.workSection}>
                <div className={`${styles.workCard} ${styles.br} ${styles.pr}`}>
                    <div data-fade-in className={`${styles.workCardImgContainer} img-container`}>
                        <img src={workImg1} alt="" />
                    </div>
                    <TitleCumTag title={`aRGOR-haereus`} tag={`Latest`} />
                    <Paragraph
                        SecondPara={`Argor-Heraeus, the world’s largest provider of precious metals along the supply chain. Dive in and explore the Golden Link.`}
                    />
                </div>
                <div className={`${styles.workCard} ${styles.pl}`}>
                    <div data-fade-in className={`${styles.workCardImgContainer} img-container`}>
                        <img src={workImg2} alt="" />
                    </div>
                    <TitleCumTag title={`Books Of Eye`} />
                    <Paragraph
                        SecondPara={`The Books of Ye is a conceptual NFT web experience depicting the five Books of Moses, in which each instance of God is replaced with Ye (Kanye West).`}
                    />
                </div>
            </div>
        </section>
    </>)

}

export default WorkSection;