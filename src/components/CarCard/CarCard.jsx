import { Link } from 'react-router-dom';
import styles from './CarCard.module.scss';

export function CarCard({ item }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={item.image} alt={item.name} className={styles.carImage} />
      </div>

      <div className={styles.body}>
        <h3 className={styles.carName}>{item.name}</h3>
        <p className={styles.carYear}>{item.year}</p>

        <p className={styles.cancellation}>
          <span className={styles.check}>✓ Free cancellation up to</span> 48h before pick-up time
        </p>

        <div className={styles.specs}>
          <span>{item.seats ?? 5} Seats</span>
          <span>{item.doors ?? 4} Doors</span>
          <span>{item.type}</span>
        </div>

        <div className={styles.footer}>
          <div className={styles.price}>
            <strong>${Number(item.pricePerDay).toFixed(2)}</strong>
            <span> / day</span>
          </div>

          <Link
            to={`/cars/${encodeURIComponent(item.name)}`}
            state={{ car: item }}
            className={styles.rentBtn}
          >
            Rent Now
          </Link>
        </div>
      </div>
    </div>
  );
}