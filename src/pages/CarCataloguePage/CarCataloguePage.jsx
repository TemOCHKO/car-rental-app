import { useState, useEffect, useRef } from 'react';
import { getCars } from '../../services/carService';
import { CarCard } from '../../components/CarCard/CarCard';
import { Pagination } from '../../components/Pagination/Pagination';
import styles from './CarCataloguePage.module.scss';

export function CarCataloguePage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const catalogueTopRef = useRef(null);

  useEffect(() => {
    let active = true;
    setLoading(true);

    async function loadCars() {
      try {
        const data = await getCars({ page, count: 6 });
        if (active) {
          setItems(Array.isArray(data?.items) ? data.items : []);
          setTotalPages(data?.totalPages || 1);
          setTotalItems(data?.totalItems || 0);
          setError(null);
        }
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) 
          setLoading(false);
      }
    }

    loadCars();
    return () => {
      active = false;
    };
  }, [page]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
    catalogueTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (loading && items.length === 0) 
    return <p className={styles.status}>Loading vehicles...</p>;
  if (error) 
    return <p className={styles.status}>Error: {error}</p>;

  return (
    <div className={styles.catalogue} ref={catalogueTopRef}>
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>
            Our Autopark <span>({totalItems} vehicles available)</span>
          </h2>
        </div>

        <ul className={styles.grid}>
          {items.map((item) => (
            <li key={item.id ?? item.name}>
              <CarCard item={item} />
            </li>
          ))}
        </ul>

        <Pagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange}/>
      </section>
    </div>
  );
}