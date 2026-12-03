import { NavLink, Link } from 'react-router-dom';
import styles from './TopPanel.module.scss';

const CAR_CLASSES = [
  { label: 'All Classes', value: 'all' },
  { label: 'Sedan', value: 'Sedan' },
  { label: 'Wagon', value: 'Wagon' },
  { label: 'Hatchback', value: 'Hatchback' },
  { label: 'SUV', value: 'SUV' },
  { label: 'Convertible', value: 'Convertible' },
];

export function TopPanel() {
    return (
        <nav className={styles.nav}>
            <NavLink to="/" className={styles.mainTitle}>
                RentIt
            </NavLink>
            <div className={styles.floatingRight}>
                <div className={styles.dropdownWrapper}>
                    <NavLink to="/cars" className={styles.navLink}>
                        Autopark <span className={styles.caret}>▾</span>
                    </NavLink>

                    <div className={styles.dropdownMenu}>
                        {CAR_CLASSES.map((item) => (
                        <Link
                            key={item.value}
                            to={item.value === 'all' ? '/cars' : `/cars?category=${encodeURIComponent(item.value)}`}
                            className={styles.dropdownItem}
                        >
                            {item.label}
                        </Link>
                        ))}
                    </div>
                </div>
                <Link to="/gallery" className={styles.navItem}>Gallery</Link>
                <Link to="/contacts" className={styles.navItem}>Contacts</Link>
            </div>
        </nav>
    );
}