import styles from './CatalogueFilters.module.scss';

const SORT_OPTIONS = [
  { key: 'price', label: 'Price', asc: 'price-asc', desc: 'price-desc' },
  { key: 'year', label: 'Year', asc: 'year-asc', desc: 'year-desc' },
  { key: 'name', label: 'Name', asc: 'name-asc', desc: 'name-desc' },
];

export function CatalogueFilters({ filters, onFilterChange, onReset }) {
    const handleSortClick = (option) => {
        if (filters.sortBy === option.asc) {
            onFilterChange('sortBy', option.desc);
        } else if (filters.sortBy === option.desc) {
            onFilterChange('sortBy', 'default');
        } else {
            onFilterChange('sortBy', option.asc);
        }
    };

    const hasActiveFilters =
        filters.category !== 'all' ||
        filters.fuel !== 'all' ||
        filters.transmission !== 'all' ||
        filters.sortBy !== 'default';

    return (
        <div className={styles.toolbar}>
            <div className={styles.leftControls}>
                <select className={styles.select} value={filters.fuel}
                 onChange={(e) => onFilterChange('fuel', e.target.value)} aria-label="Filter by fuel type">
                    <option value="all">Fuel: Any</option>
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Electric">Electric</option>
                </select>

                <select className={styles.select} value={filters.transmission} onChange={(e) => onFilterChange('transmission', e.target.value)} aria-label="Filter by transmission">
                    <option value="all">Gearbox: Any</option>
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                </select>

                {hasActiveFilters && (
                <button type="button" className={styles.resetBtn} onClick={onReset}>
                    Reset
                </button>
                )}
            </div>

            <div className={styles.sortGroup} role="group" aria-label="Sort vehicles">
                <span className={styles.sortLabel}>Sort by:</span>
                {SORT_OPTIONS.map((opt) => {
                const isAsc = filters.sortBy === opt.asc;
                const isDesc = filters.sortBy === opt.desc;
                const isActive = isAsc || isDesc;

                return (
                    <button key={opt.key} type="button" className={`${styles.sortBtn} ${isActive ? styles.activeSort : ''}`} onClick={() => handleSortClick(opt)}
                    >
                    <span>{opt.label}</span>
                        <span className={styles.arrow}>
                            {isAsc ? '↑' : isDesc ? '↓' : '↕'}
                        </span>
                    </button>
                );
                })}
            </div>
        </div>
    );
}