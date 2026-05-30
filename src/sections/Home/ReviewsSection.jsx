import styles from "./ReviewsSection.module.css";

import profileImage1 from "./../../assets/images/profileImage1.png";
import profileImage2 from "./../../assets/images/profileImage2.png";
import profileImage3 from "./../../assets/images/profileImage3.png";
import { useRef } from "react";
import { useFadeInAnimation } from "../../hooks/useFadeInAnimation";

const ReviewsSection = () => {
    const container = useRef(null);
    useFadeInAnimation(container);

    return (<>
        <section ref={container} className="container">
            <div className={styles.reviewsSection}>
                <div className={`${styles.reviewCard} ${styles.rb}`}>
                    <p data-fade-in>"A very promising Creative Director and Interactive Designer given his natural aesthetic taste and innate instinct for functionality"</p>
                    <div data-fade-in className={styles.userProfile}>
                        <img src={profileImage1} alt="" className={styles.profileImg} />
                        <div className={styles.profileDetails}>
                            <div className={styles.username}>Enea Rossi</div>
                            <div className={styles.userDesignation}>Co-Founder at <span>Adoratorio</span> </div>
                        </div>
                    </div>
                </div>
                <div className={styles.reviewSeparator}></div>
                <div className={`${styles.reviewCard} ${styles.rb}`}>
                    <p data-fade-in>"A very promising Creative Director and Interactive Designer given his natural aesthetic taste and innate instinct for functionality"</p>
                    <div data-fade-in className={styles.userProfile}>
                        <img src={profileImage2} alt="" className={styles.profileImg} />
                        <div className={styles.profileDetails}>
                            <div className={styles.username}>Bruno Arizio</div>
                            <div className={styles.userDesignation}>Creative Director at <span>Studio BA</span></div>
                        </div>
                    </div>
                </div>
                <div className={styles.reviewSeparator}></div>

                <div className={`${styles.reviewCard}`}>
                    <p data-fade-in>"A very promising Creative Director and Interactive Designer given his natural aesthetic taste and innate instinct for functionality"</p>
                    <div data-fade-in className={styles.userProfile}>
                        <img src={profileImage3} alt="" className={styles.profileImg} />
                        <div className={styles.profileDetails}>
                            <div className={styles.username}>SOfia PaPadopoulou</div>
                            <div className={styles.userDesignation}>Designer & Art Director</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>)
}

export default ReviewsSection;