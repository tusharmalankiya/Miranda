// AWARDS CATEGORY
import styles from "./Category.module.css";
// import openedIcon from "./../../assets/images/aboutPage/openedIcon.png";
import closedIcon from "./../../assets/images/aboutPage/closedIcon.png";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Category = ({ categoryTitle, categorySubTitle, Component, status }) => {
    const [isOpen, setIsOpen] = useState(status);
    const [height, setHeight] = useState(null);
    const contentRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            setHeight(contentRef.current.scrollHeight);
        } else {
            setHeight(0);
        }

    }, [isOpen]);

    const toggleCategory = () => {
        setIsOpen((prev) => !prev);
    };

    return (<>

        <div className={styles.categoryWrapper}>
            <div data-fade-in className={styles.categoryContainer} onClick={toggleCategory}>
                <div className={styles.categoryHeadingContainer}>
                    <h3>{categoryTitle}</h3>
                    {categorySubTitle && <p>{categorySubTitle}</p>}
                </div>
                <img
                    src={closedIcon}
                    alt="category icon"
                    className={isOpen ? styles.rotateUp : styles.rotateDown}
                />
            </div>
            <div
                ref={contentRef}
                className={`${styles.contentWrapper} ${isOpen ? styles.show : styles.hide
                    }`}
                style={{
                    maxHeight:  height !== null ? `${height}px` : undefined,
                    opacity: isOpen ? 1 : 0,
                }}
            >
                {isOpen && Component && <Component />}
            </div>
        </div>
    </>)
}


export default Category;