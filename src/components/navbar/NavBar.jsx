import { Link } from 'react-router-dom'
import styles from './navbar.module.css'
import close from './assets/icon-close.png'
import logo from './assets/logo.png'
import profile from './assets/icon-profile.png'
import request from './assets/icon-request.png'
import mayak from './assets/icon-mayak.png'
import event from './assets/icon-event.png'
import message from './assets/icon-message.png'


function Navbar({ isOpen, closeMenu }) {
    return (
        <>
            <nav className={`${styles.navbar} ${isOpen ? styles.navbarOpen : styles.navbarClose}`}>
                <img
                    src={close}
                    alt="icon-close"
                    className={styles.closeIcon}
                    onClick={closeMenu}
                />
                <ul className={styles.navlist}>
                    <li className={styles.navItemLogo}>
                        <Link to="/">
                            <img src={logo} alt="logo" />
                        </Link>
                    </li>
                    <li className={styles.navItem}>
                        <Link to="/profile">
                            <img src={profile} alt="icon-profile" />
                            <span>Профиль</span>
                        </Link>
                    </li>
                    <li className={styles.navItem}>
                        <Link to="/requests">
                            <img src={request} alt="icon-request" />
                            <span>Заявки</span>
                        </Link>
                    </li>
                    <li className={styles.navItem}>
                        <Link to="/my-lighthouse">
                            <img src={mayak} alt="icon-mayak" />
                            <span>Мой маяк</span>
                        </Link>
                    </li>
                    <li className={styles.navItem}>
                        <Link to="/events">
                            <img src={event} alt="icon-event" />
                            <span>Лента мероприятий</span>
                        </Link>
                    </li>
                    <li className={styles.navItem}>
                        <Link to="/community">
                            <img src={message} alt="icon-message" />
                            <span>Комьюнити</span>
                        </Link>
                    </li>
                </ul>
            </nav>
            {isOpen && (
                <div
                    className={styles.overlay}
                    onClick={closeMenu}
                ></div>
            )}
        </>
    )
}

export default Navbar