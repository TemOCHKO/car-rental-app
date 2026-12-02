import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCars } from '../../services/carService';
import styles from './FeaturedCarCatalogue.module.scss';
import { SimpleCarCard } from '../SimpleCarCard/SimpleCarCard';

export function FeaturedCarCatalogue() {

    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;

        async function loadFeatured() {
        try {
            const data = await getCars({ page: 1, count: 3 });
            if (active) {
                setCars(Array.isArray(data?.items) ? data.items : []);
            }
        } catch (err) {
            console.error('Failed to load featured autopark:', err);
        } finally {
            if (active) {
                setLoading(false);
            }
        }
        }

        loadFeatured();
        return () => {
        active = false;
        };
    }, []);

    return (
        <section className={styles.section}>
        <div className={styles.container}>
            <div className={styles.headerBlock}>
            <h2 className={styles.heading}>Featured Autopark</h2>
            <span className={styles.accentLine} />
            <p className={styles.subtext}>
                Inspected, insured, and ready for city drives or long-distance trips across Ukraine.
            </p>
            </div>

            {loading ? (
            <p className={styles.statusText}>Loading featured vehicles...</p>
            ) : (
            <ul className={styles.grid}>
                {cars.map((car) => (
                <li key={car.id ?? car.name}>
                    <SimpleCarCard car={car} />
                </li>
                ))}
            </ul>
            )}

            <div className={styles.ctaWrapper}>
            <Link to="/cars" className={styles.viewAllBtn}>
                View Full Autopark
            </Link>
            </div>
        </div>
        </section>
    );
}