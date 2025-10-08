import styles from "./Gallery.module.css";
import gallery1 from "./../../assets/images/project-details/gallery1.png";
import gallery2 from "./../../assets/images/project-details/gallery2.png";
import gallery3 from "./../../assets/images/project-details/gallery3.png";
import { FaChevronCircleLeft, FaChevronCircleRight, FaDotCircle, FaCircle } from "react-icons/fa";

import { useEffect, useState } from "react";


const Gallery2 = () => {
    const images = [gallery1, gallery2, gallery3];
    const [currentIndex, setCurrentIndex] = useState(0);
    const slideDuration = 2000; // seconds per slide

    // Auto slide
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, slideDuration);
        return () => clearInterval(interval);
    }, [images.length]);

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };
    return (<>
        <section className="container">
            <div className={styles.container}>
                {/* Arrows */}
                <div className={`${styles.arrow} ${styles.left}`} onClick={prevSlide}>
                    <FaChevronCircleLeft />
                </div>

                <div className={`${styles.arrow} ${styles.right}`} onClick={nextSlide}>
                    <FaChevronCircleRight />
                </div>

                {/* Images */}
                {images.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt={`slide-${index}`}
                        className={`${styles.image} ${index === currentIndex ? styles.active : ""}`}
                    />
                ))}

                {/* Dots */}
                <div className={styles.dots}>
                    {images.map((_, index) => (
                        <div
                            key={index}
                            className={styles.dot}
                            onClick={() => setCurrentIndex(index)}
                        >
                            {index === currentIndex ? <FaDotCircle /> : <FaCircle />}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    </>)
}

export default Gallery2;