import styles from "./MainTitle.module.css";

const MainTitle = ({ mainTitleName, mainTitleImg, titleSpan }) => {
    return (<>
        <div className={`${styles.awardsMainTitle}`}>
            <div className={styles.mainTitleContainer}>
                <h2 className={styles.mainTitle}>
                    {mainTitleName}
                </h2>
                {mainTitleImg && <img src={mainTitleImg} alt="mainTitleImg" />}
                {titleSpan && <span className={`${styles.mainTitle} ${styles.num}`}>{titleSpan}</span>}
            </div>
        </div> 
    </>)
}

export default MainTitle;