import CountUp from "react-countup";
import styles from "./MainTitle.module.css";


const MainTitle = ({ mainTitleName, mainTitleImg, titleSpan }) => {

    return (<>
        <div className={`${styles.awardsMainTitle}`}>
            <div className={styles.mainTitleContainer}>
                <h2 data-fade-in className={styles.mainTitle}>
                    {mainTitleName}
                </h2>
                {mainTitleImg &&
                    <div data-fade-in className={`${styles.imgContainer} img-container`}>
                        <img src={mainTitleImg} alt="mainTitleImg" />
                    </div>
                }
                {titleSpan && <span className={`${styles.mainTitle} ${styles.num}`}>({
                    (<CountUp
                        start={0}
                        end={titleSpan}
                        duration={2.5}
                        enableScrollSpy
                        // prefix="("
                        // suffix=")"
                        scrollSpyOnce={true} // only run once
                        formattingFn={(value) => value.toString().padStart(2, "0")}
                    />)
                })</span>}
            </div>
        </div>
    </>)
}

export default MainTitle;