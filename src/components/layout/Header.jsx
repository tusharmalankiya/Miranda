import logo from './../../assets/images/logo.svg';
// import bars from './../../assets/images/bars.svg';
import styles from "./Header.module.css";
import HamburgerMenu from '../ui/HamburgerMenu';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <>
            <header className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.location}>Amsterdam, NL</span>
                    <Link to="/"  >
                        <img className={styles.mainLogo} src={logo} alt="logo" />
                    </Link>

                    <div className={styles.menuLogoContainer}>
                        <span>Menu</span>
                        <HamburgerMenu />
                    </div>
                </div>
            </header>
        </>
    )
}




export default Header;