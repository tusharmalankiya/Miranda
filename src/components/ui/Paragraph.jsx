import styles from "./Paragraph.module.css";

const Paragraph = ({firstLetter, firstPara, SecondPara}) => {
    return (<>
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
    </>)
}

export default Paragraph;