import { NavLink, Link } from 'react-router-dom';
import styles from './TopPanel.module.scss';

export function TopPanel() {
    return (
        <nav className={styles.nav}>
            <NavLink to="/" className={styles.mainTitle}>
                And Rent Them All
            </NavLink>
            <div className={styles.floatingRight}>
                <Link to="/cars" className={styles.navItem}>Autopark</Link>
                <Link to="/gallery" className={styles.navItem}>Gallery</Link>
                <Link to="/contacts" className={styles.navItem}>Contacts</Link>
            </div>
        </nav>
    );
}