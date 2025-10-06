import logo from './../../assets/images/logo.svg';
import bars from './../../assets/images/bars.svg';
import styles from "./Header.module.css";

const Header = () => {
    return (
        <>
            <header className='container'>
                <div className={styles.header}>
                    <span className={styles.location}>Amsterdam, NL</span>
                    <img src={logo} alt="logo" />
                    <div className={styles.menuLogoContainer}>
                        <span>Menu</span>
                        <img className={styles.barsIcon} src={bars} alt="hamburger menu" />
                    </div>
                </div>
            </header>
        </>
    )
}




export default Header;