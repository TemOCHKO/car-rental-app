import { useState, useEffect } from 'react';
import { getRandomCars } from '../../services/carService';
import { CarCard } from '../../components/CarCard/CarCard';
import styles from './CarCataloguePage.module.scss';

export function CarCataloguePage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadCars() {
      try {
        setLoading(true);
        const data = await getRandomCars(6);
        if (isMounted) {
          setItems(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load vehicles');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadCars();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) return <p>Loading vehicles...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className={styles.catalogue}>
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>
            Economy <span>(from $20/day)</span>
          </h2>
          <div className={styles.arrows}>
            <button type="button" aria-label="Previous">&lt;</button>
            <button type="button" className={styles.activeArrow} aria-label="Next">&gt;</button>
          </div>
        </div>

        <ul className={styles.grid}>
          {items.map((item) => (
            <li key={item.name}>
              <CarCard item={item} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}