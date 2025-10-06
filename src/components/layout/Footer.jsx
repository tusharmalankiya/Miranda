import styles from "./Footer.module.css";

const Footer = () =>{
    return (<>
    <section className="container">
        <div className={styles.footer}>
            <div className={styles.item}>Twitter</div>
            <div className={styles.item}>Dribble</div>
            <div className={styles.item}>Instagram</div>
            <div className={styles.item}>Behance</div>
        </div>
    </section>
    </>)
}

export default Footer;