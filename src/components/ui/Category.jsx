    // AWARDS CATEGORY
    import styles from "./Category.module.css";
    // import openedIcon from "./../../assets/images/aboutPage/openedIcon.png";
    import closedIcon from "./../../assets/images/aboutPage/closedIcon.png";
    import { useEffect, useRef, useState } from "react";
    import FadeInOnScroll from "../../FadeInOnScroll";

    const Category = ({ categoryTitle, categorySubTitle, Component, status }) => {
        const [isOpen, setIsOpen] = useState(status);
        const [height, setHeight] = useState(0);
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
        <FadeInOnScroll>
                    <div className={styles.categoryContainer} onClick={toggleCategory}>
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
                            </FadeInOnScroll>
                    <div
                        ref={contentRef}
                        className={`${styles.contentWrapper} ${isOpen ? styles.show : styles.hide
                            }`}
                            style={{
                                maxHeight: `${height}px`,
                                opacity: isOpen ? 1 : 0,
                            }}
                            >
                        {Component && <Component />}
                    </div>
                </div>
        </>)
    }


    export default Category;