import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getCars } from '../../services/carService';
import { CarCard } from '../../components/CarCard/CarCard';
import { Pagination } from '../../components/Pagination/Pagination';
import { CatalogueFilters } from '../../components/CatalogueFilters/CatalogueFilters';
import styles from './CarCataloguePage.module.scss';

const DEFAULT_FILTERS = {
    category: 'all',
    fuel: 'all',
    transmission: 'all',
    sortBy: 'default',
    search: '',
};

export function CarCataloguePage() {
    const catalogueTopRef = useRef(null);
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalItems, setTotalItems] = useState(0);

    const [searchParams, setSearchParams] = useSearchParams();
    const activeCategory = searchParams.get('category') || 'all';
    const [filters, setFilters] = useState({
        fuel: 'all',
        transmission: 'all',
        sortBy: 'default',
    });

    useEffect(() => {
        setPage(1);
    }, [activeCategory]);

    useEffect(() => {
        let active = true;
        setLoading(true);

        async function loadCars() {
        try {
            const data = await getCars({
            page,
            count: 6,
            category: activeCategory,
            ...filters,
            });
            if (active) {
                setItems(Array.isArray(data?.items) ? data.items : []);
                setTotalPages(data?.totalPages || 1);
                setTotalItems(data?.totalItems || 0);
                setError(null);
            }
        } catch (err) {
            if (active) setError(err.message);
        } finally {
            if (active) setLoading(false);
        }
        }

        loadCars();
        return () => {
            active = false;
        };
    }, [page, activeCategory, filters]);

    const handleFilterChange = (key, value) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
        setPage(1);
    };

    const handleResetFilters = () => {
        setFilters({ fuel: 'all', transmission: 'all', sortBy: 'default' });
        setSearchParams({});
        setPage(1);
    };

    const handlePageChange = (newPage) => {
        setPage(newPage);
        catalogueTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <div className={styles.catalogue} ref={catalogueTopRef}>
        <section className={styles.section}>
            <div className={styles.sectionHeader}>
            <h2>
                {activeCategory === 'all' ? 'Our Autopark' : `${activeCategory} Autopark`}{' '}
                <span>({totalItems} vehicles found)</span>
            </h2>
            </div>

            <CatalogueFilters filters={{ ...filters, category: activeCategory }} onFilterChange={handleFilterChange} onReset={handleResetFilters}/>
            {error && <p className={styles.status}>Error: {error}</p>}

            {!loading && items.length === 0 ? (
            <div className={styles.emptyState}>
                <p>No vehicles match your selected filters.</p>
            </div>
            ) : (
            <ul className={styles.grid}>
                {items.map((item) => (
                <li key={item.id ?? `${item.make}-${item.model}`}>
                    <CarCard item={item} />
                </li>
                ))}
            </ul>
            )}

            <Pagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange}/>
        </section>
        </div>
    );
}