import { Link } from 'react-router-dom';
import styles from "./SimpleCarCard.module.scss"

export function SimpleCarCard({car}) {
    return (
        <>
            <article key={car.id} className={styles.card}>
                <div className={styles.imageBox}>
                <img
                    src={car.image}
                    alt={`${car.make} ${car.model}`}
                    className={styles.carImage}
                />
                {car.category && (
                    <span className={styles.badge}>{car.category}</span>
                )}
                </div>

                <div className={styles.cardBody}>
                <div className={styles.titleRow}>
                    <h3 className={styles.carTitle}>
                    {car.name} {car.model}
                    </h3>
                </div>

                <div className={styles.specs}>
                    <span>{car.year && <span className={styles.year}>{car.year}</span>}</span>
                </div>

                <div className={styles.cardFooter}>
                    <div className={styles.priceBlock}>
                    <span className={styles.price}>${car.pricePerDay ?? 55}</span>
                    <span className={styles.perDay}>/ day</span>
                    </div>

                    <Link to="/cars" className={styles.rentLink}>
                        Rent Now →
                    </Link>
                </div>
                </div>
            </article>
        </>
    );
}