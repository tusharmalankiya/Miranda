import styles from "./Paragraph.module.css";

const Paragraph = ({ firstLetter, firstPara, SecondPara, ...props }) => {
    return (<>
        <div {...props} className={styles.container}>

            <div data-fade-in className={styles.TopParaContainer}>
                {firstLetter &&
                    <span className={styles.initial}>
                        <span>{firstLetter}</span>
                    </span>
                }<p>{firstPara}</p>
            </div>
            {SecondPara &&
                <div data-fade-in>
                    <p>{SecondPara}</p>
                </div>
            }
        </div>
    </>)
}

export default Paragraph;