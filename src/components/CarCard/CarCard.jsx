import { Link } from 'react-router-dom';
import styles from './CarCard.module.scss';

export function CarCard({ item }) {
    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
            <img src={item.image} alt={`${item.make} ${item.model}`} className={styles.carImage}/>
            {item.category && (
                <span className={styles.badge}>{item.category}</span>
            )}
            </div>

            {item.category && (
                <span className={styles.badge}>{item.category}</span>
            )}

            <div className={styles.body}>
            <h3 className={styles.carName}>{item.make} {item.model}</h3>
            <p className={styles.carYear}>{item.year}</p>

            <div className={styles.specs}>
                <span>{item.seats ?? 5} Seats</span>
                <span>{item.transmission}</span>
                <span>{item.doors ?? 4} Doors</span>
                <span>{item.type}</span>
            </div>

            <div className={styles.footer}>
                <div className={styles.price}>
                    <strong>${Number(item.pricePerDay).toFixed(2)}</strong>
                    <span> / day</span>
                </div>

                <Link to={`/cars/${encodeURIComponent(item.id)}`} state={{ car: item }} className={styles.rentBtn}>
                    Rent Now
                </Link>
            </div>
            </div>
        </div>
    );
}