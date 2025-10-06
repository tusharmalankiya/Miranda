import styles from "./GetInTouchSection.module.css";

const GetInTouchSection = () => {
    return (<>
        <section className="container">
            <div className={styles.sectionContainer}>
                <div className={styles.marqueeInner}>
                    <div className={styles.type1AD}>
                        Let’s create something together
                    </div>
                    <div className={styles.type2AD}>
                        <span>
                            email me
                        </span>
                    </div>
                    <div className={styles.type1AD}>
                        Let’s create something together
                    </div>
                    <div className={styles.type2AD}>
                        <span>
                            email me
                        </span>
                    </div>
                </div>
            </div>
        </section>
    </>)
}

export default GetInTouchSection;