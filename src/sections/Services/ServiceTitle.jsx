import styles from "./ServiceTitle.module.css";
import MainTitle from "./../../components/ui/MainTitle";

const ServiceTitle = () => {
    return (<>
        <section className="container">
            <div className={styles.titleContainer}>
                <MainTitle mainTitleName="Services Made For Growth" />
            </div>
            <div className={styles.subTitleContainer}>
                <div className={styles.content}>
                    <span>Branding - Marketing - website - </span>
                    <span>Branding - Marketing - website - </span>
                    <span>Branding - Marketing - website - </span>
                </div>
            </div>
        </section>
    </>)
}

export default ServiceTitle;