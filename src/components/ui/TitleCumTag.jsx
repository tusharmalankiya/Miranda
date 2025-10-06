import styles from "./TitleCumTag.module.css";
const TitleCumTag = ({title, tag}) => {
    return (<>
        <div className={styles.titleContainer}>
            <h2>{title}</h2>
            {tag && <span className={styles.tag}>{tag}</span>}
        </div>
    </>)
}

export default TitleCumTag;