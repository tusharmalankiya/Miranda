import styles from "./ServiceTitle.module.css";
// import MainTitle from "./../../components/ui/MainTitle";

const ServiceTitle = () => {
    return (<>
        <section className="container">
            <div className={styles.titleContainer}>
                {/* <MainTitle mainTitleName="Services Made For Growth" /> */}
                <div className={`${styles.awardsMainTitle}`}>
                    <div className={styles.mainTitleContainer}>
                        <h2 data-fade-in className={styles.mainTitle}>
                            Services Made For Growth
                        </h2>
                    </div>
                </div>
            </div>


            <div className={styles.subTitleContainer}>
                <div className={styles.bannerWrapper}>
                    <div className={styles.bannerTrack}>
                        <div className={styles.content}>
                            <span>Branding - Marketing - website - </span>
                            <span>Branding - Marketing - website - </span>
                            <span>Branding - Marketing - website - </span>
                        </div>
                        <div className={styles.content}>
                            <span>Branding - Marketing - website - </span>
                            <span>Branding - Marketing - website - </span>
                            <span>Branding - Marketing - website - </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>)
}

export default ServiceTitle;