import FadeInOnScroll from "../../FadeInOnScroll";
import styles from "./TitleCumTag.module.css";
const TitleCumTag = ({title, tag}) => {
    return (<>
    <FadeInOnScroll>

        <div className={styles.titleContainer}>
            <h2>{title}</h2>
            {tag && <span className={styles.tag}>{tag}</span>}
        </div>
    </FadeInOnScroll>
    </>)
}

export default TitleCumTag;