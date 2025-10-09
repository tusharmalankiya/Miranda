import styles from "./MainTitle.module.css";

const MainTitle = ({ mainTitleName, mainTitleImg, titleSpan }) => {
    return (<>
        <div className={`${styles.awardsMainTitle}`}>
            <div className={styles.mainTitleContainer}>
                <h2 className={styles.mainTitle}>
                    {mainTitleName}
                </h2>
                {mainTitleImg &&
                    <div className={`${styles.imgContainer} img-container`}>
                        <img src={mainTitleImg} alt="mainTitleImg" />
                    </div>
                }
                {titleSpan && <span className={`${styles.mainTitle} ${styles.num}`}>{titleSpan}</span>}
            </div>
        </div>
    </>)
}

export default MainTitle;