import styles from "./Details.module.css";
import detailsImg from "./../../assets/images/project-details/details.png";
import Paragraph from "./../../components/ui/Paragraph";
// import arrowIcon from "./../../assets/icons/arrow.svg";
import { IoIosLink } from "react-icons/io";
import FadeInOnScroll from "../../FadeInOnScroll";


const Details = () => {
    return (<>
        <section className="container">
            <div className={styles.detailsContainer}>
                <FadeInOnScroll>

                <aside>
                    <div className={`${styles.imgContainer} img-container`}>
                        <img src={detailsImg} alt="" />
                    </div>
                </aside>
                </FadeInOnScroll>
                <div className={styles.detailsContentContainer}>
                    <FadeInOnScroll>

                    <div className={styles.header}>
                        <h3>Om Swami</h3>
                        <div className={styles.headerBtnsContainer}>
                            <Btn content={`portfolio`} />
                            <Btn content={`digital`} />
                        </div>
                    </div>
                    </FadeInOnScroll>
                    <FadeInOnScroll>

                    <div className={styles.client}>
                        <div>
                            <h4>Client:</h4>
                            <span>Om Swami</span>
                        </div>
                        <div>
                            <h4>Year:</h4>
                            <span>2022</span>
                        </div>
                    </div>
                    </FadeInOnScroll>
                    <Paragraph firstLetter={`O`}
                        firstPara={`           m Swami is a spiritual leader, bestselling author 
           and serial entrepreneur who resides in the  
           Himalayan foothills. We wanted to celebrate the wonderful world of Om Swami through a series of smooth illustrations and transitions, basing the main navigation on Monk, Author, Entrepreneur and Spiritual Journey.`}
                    />

                    <div className={styles.launchBtnContainer}>
                    <FadeInOnScroll>
                        <LaunchBtn content={`Launch site`} />
                    </FadeInOnScroll>
                    </div>

                </div>
            </div>
        </section>
    </>)
}

export default Details;



const Btn = ({ content }) => {
    return (<>
        <div className={styles.btnContainer}>
            <span className={styles.btnText}>{content}</span>
            <i className={styles.btnIcon}>
                <IoIosLink color="white" size="1.2rem" />
            </i>
        </div>
    </>)

}


const LaunchBtn = ({ content }) => {
    return (<>
        <div className={styles.launchBtn}>
            <svg className={`${styles.launchBtnIcon} ${styles.leftArrow}`} width="122" height="38" viewBox="0 0 122 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 18.591L120.312 17.941M103.125 1.02698C105.875 6.66498 113.3 17.94 121 17.94C115.042 18.157 105.466 25.746 103.125 36.805" stroke="currentColor" strokeWidth="2" />
            </svg>
            <div className={styles.launchBtnTextContainer}>
                <h4>{content}</h4>
            </div>
            <svg className={`${styles.launchBtnIcon} ${styles.rightArrow}`} width="122" height="38" viewBox="0 0 122 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 18.591L120.312 17.941M103.125 1.02698C105.875 6.66498 113.3 17.94 121 17.94C115.042 18.157 105.466 25.746 103.125 36.805" stroke="currentColor" strokeWidth="2" />
            </svg>
        </div>
    </>)
}