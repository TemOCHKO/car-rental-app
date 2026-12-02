import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getRandomCars } from '../../services/carService';
import styles from './FeaturedCarCatalogue.module.scss';
import { SimpleCarCard } from '../SimpleCarCard/SimpleCarCard'

export function FeaturedCarCatalogue() {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;

        async function loadFeatured() {
            try {
                const allCars = await getRandomCars();
                if (active) {
                    setCars((allCars ?? []).slice(0, 3));
                }
            } catch (err) {
                console.error('Failed to load featured autopark:', err);
            } finally {
                if (active) setLoading(false);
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
                <span className={styles.eyebrow}>OUR FLEET</span>
                <h2 className={styles.heading}>Featured Autopark</h2>
                <span className={styles.accentLine} />
                <p className={styles.subtext}>
                    Inspected, insured, and ready for city drives or long-distance trips across Ukraine.
                </p>
                </div>

                {loading ? (
                <p className={styles.statusText}>Loading featured vehicles...</p>
                ) : (
                <div className={styles.grid}>
                    {cars.map((car) => (
                        <li key={car.name}>
                            <SimpleCarCard car={car} />
                        </li>
                    ))}
                </div>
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