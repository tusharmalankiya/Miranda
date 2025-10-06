import styles from "./Gallery.module.css";
import gallery1 from "./../../assets/images/project-details/gallery1.png";
import gallery2 from "./../../assets/images/project-details/gallery2.png";
import gallery3 from "./../../assets/images/project-details/gallery3.png";


const Gallery = () => {
    return (<>
        <section className="container">
            <div className={styles.galleryContainer}>
                <img src={gallery1} alt="" />
                <img src={gallery2} alt="" />
                <img src={gallery3} alt="" />
            </div>
        </section>
    </>)
}

export default Gallery;