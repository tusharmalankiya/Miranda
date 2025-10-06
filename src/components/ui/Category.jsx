// AWARDS CATEGORY
import styles from "./Category.module.css";
import opnedIcon from "./../../assets/images/aboutPage/openedIcon.png";
import closedIcon from "./../../assets/images/aboutPage/closedIcon.png";

const Category = ({ categoryTitle, categorySubTitle, Component, status }) => {
    return (<>
    <div className={styles.categoryWrapper}>
        <div className={styles.categoryContainer}>
            <div className={styles.categoryHeadingContainer}>
                <h3>{categoryTitle}</h3>
                {categorySubTitle && <p>{categorySubTitle}</p>}
            </div>
            <img src={status ? opnedIcon : closedIcon} alt="category icon" />
        </div>
        {Component && <Component />}
    </div>
    </>)
}


export default Category;