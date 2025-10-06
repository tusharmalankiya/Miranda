import styles from "./ServicesSection.module.css";
import Paragraph from "./../../components/ui/Paragraph";
import trophyImg from "./../../assets/images/services/trophy.png";
import xIcon from "./../../assets/images/services/x.svg";
import closedIcon from "./../../assets/images/aboutPage/closedIcon.png";

const ServicesSection = () => {
    return (<>
        <section className="container">
            <div className={styles.servicesContainer}>
                <aside>
                    <img src={trophyImg} alt="img" />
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


const ServiceCard = ({ num, heading, content }) => {
    return (<>
        <div className={styles.cardContainer}>
            <div className={styles.cardHeadingContainer}>
                <span className={styles.num}>{num}</span>
                <div className={styles.cardHeading}>
                    <h2>{heading}</h2>
                    <img src={closedIcon} alt="icon" />
                </div>
            </div>
            <p>
                {content}
            </p>
        </div>

    </>)
}