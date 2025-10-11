import logo from './../../assets/images/logo.svg';
// import bars from './../../assets/images/bars.svg';
import styles from "./Header.module.css";
import HamburgerMenu from '../ui/HamburgerMenu';
import { Link } from 'react-router-dom';
import FadeInOnScroll from '../../FadeInOnScroll';

const Header = () => {
    return (
        <>
            <header className={styles.container}>
                <div className={styles.header}>
                    <FadeInOnScroll>

                    <span className={styles.location}>Amsterdam, NL</span>
                    </FadeInOnScroll>
                    <FadeInOnScroll>

                    <Link to="/"  >
                        <img className={styles.mainLogo} src={logo} alt="logo" />
                    </Link>
                    </FadeInOnScroll>
                    <div className={styles.menuLogoContainer}>
                        <FadeInOnScroll>

                        <span>Menu</span>
                        </FadeInOnScroll>
                        <HamburgerMenu />
                    </div>
                </div>
            </header>
        </>
    )
}




export default Header;