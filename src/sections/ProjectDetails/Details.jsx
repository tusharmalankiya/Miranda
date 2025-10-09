import styles from "./Details.module.css";
import detailsImg from "./../../assets/images/project-details/details.png";
import Paragraph from "./../../components/ui/Paragraph";
import arrowIcon from "./../../assets/icons/arrow.svg";
import { IoIosLink } from "react-icons/io";


const Details = () => {
    return (<>
        <section className="container">
            <div className={styles.detailsContainer}>
                <aside>
                    <div className={`${styles.imgContainer} img-container`}>
                        <img src={detailsImg} alt="" />
                    </div>
                </aside>
                <div className={styles.detailsContentContainer}>
                    <div className={styles.header}>
                        <h3>Om Swami</h3>
                        <div className={styles.headerBtnsContainer}>
                            <Btn content={`portfolio`} />
                            <Btn content={`digital`} />
                        </div>
                    </div>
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
                    <Paragraph firstLetter={`O`}
                        firstPara={`           m Swami is a spiritual leader, bestselling author 
           and serial entrepreneur who resides in the  
           Himalayan foothills. We wanted to celebrate the wonderful world of Om Swami through a series of smooth illustrations and transitions, basing the main navigation on Monk, Author, Entrepreneur and Spiritual Journey.`}
                    />
                    <div className={styles.launchBtn}>

                        <h4>Launch site</h4>

                        <img src={arrowIcon} alt="" />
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