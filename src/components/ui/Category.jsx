// AWARDS CATEGORY
import styles from "./Category.module.css";
// import openedIcon from "./../../assets/images/aboutPage/openedIcon.png";
import closedIcon from "./../../assets/images/aboutPage/closedIcon.png";
import { useState } from "react";

const Category = ({ categoryTitle, categorySubTitle, Component, status}) => {
    const [isOpen, setIsOpen] = useState(status);

    const toggleCategory = () => {
        setIsOpen((prev) => !prev);
    };

    return (<>
        <div className={styles.categoryWrapper}>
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
            <div
                className={`${styles.contentWrapper} ${isOpen ? styles.show : styles.hide
                    }`}
            >
                {Component && <Component />}
            </div>
        </div>
    </>)
}


export default Category;