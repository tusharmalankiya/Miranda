import FadeInOnScroll from "../../FadeInOnScroll";
import styles from "./Paragraph.module.css";

const Paragraph = ({firstLetter, firstPara, SecondPara}) => {
    return (<>
            <FadeInOnScroll>
        <div className={styles.container}>

            <div className={styles.TopParaContainer}>
                {firstLetter &&
                <span className={styles.initial}>
                    <span>{firstLetter}</span>
                </span>
                 }<p>{firstPara}</p>
            </div>
            {SecondPara && <p>{SecondPara}</p>}
        </div>
            </FadeInOnScroll>
    </>)
}

export default Paragraph;