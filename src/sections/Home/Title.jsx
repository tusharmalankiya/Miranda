
import FadeInOnScroll from "../../FadeInOnScroll";
import styles from "./Title.module.css";

const Title = () => {
    return (<>
        <section className="container">
                <FadeInOnScroll>
            <div className={styles.titleContainer}>
                <h1>Miranda</h1>

            </div>
                </FadeInOnScroll>
        </section>
    </>)
}

export default Title;