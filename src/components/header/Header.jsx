import { useState } from 'react';
import Navbar from '../navbar/NavBar';
import logo from './assets/logo-header.svg';
import bell from './assets/icon-bell.svg';
import burger from './assets/icon-burger.svg';
import call from './assets/icon-call.svg';
import styles from './header.module.css';

function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const openMenu = () => setIsOpen(true);
    const closeMenu = () => setIsOpen(false);

    return (
        <header className={styles.header}>
            <img src={logo} alt="logo" />
            <div className={styles.headerIcons}>
                <img src={call} alt="icon-call" />
                <img src={bell} alt="icon-alert" />
                <img
                    src={burger}
                    alt="icon-burger"
                    onClick={openMenu}
                    className={styles.burgerIcon}
                />
            </div>
            <Navbar isOpen={isOpen} closeMenu={closeMenu} />
        </header>
    )
}

export default Header