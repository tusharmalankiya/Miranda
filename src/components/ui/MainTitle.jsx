import CountUp from "react-countup";
import FadeInOnScroll from "../../FadeInOnScroll";
import styles from "./MainTitle.module.css";

const MainTitle = ({ mainTitleName, mainTitleImg, titleSpan }) => {
    return (<>
        <FadeInOnScroll>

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
        </FadeInOnScroll>
    </>)
}

export default MainTitle;