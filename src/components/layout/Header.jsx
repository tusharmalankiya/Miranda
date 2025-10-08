import logo from './../../assets/images/logo.svg';
// import bars from './../../assets/images/bars.svg';
import styles from "./Header.module.css";
import HamburgerMenu from '../ui/HamburgerMenu';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <>
            <header className='container'>
                <div className={styles.header}>
                    <span className={styles.location}>Amsterdam, NL</span>
                    <Link to="/" >
                        <img src={logo} alt="logo" />
                    </Link>
                    <div className={styles.menuLogoContainer}>
                        <span>Menu</span>
                        <HamburgerMenu />
                        {/* <div className={styles.menuContainer}>  
                            <img className={styles.barsIcon} src={bars} alt="hamburger menu" />
                        </div> */}
                    </div>
                </div>
            </header>
        </>
    )
}




export default Header;