import styles from './Pagination.module.scss';

export function Pagination({ currentPage, totalPages, onPageChange }) {
    if (totalPages <= 1) return null;

    const getPageNumbers = () => {
        const pages = [];
        for (let i = 1; i <= totalPages; i++) {
        if ( i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)
        ) {
            pages.push(i);
        } else if (pages[pages.length - 1] !== '...') {
            pages.push('...');
        }
        }
        return pages;
    };

    return (
        <nav className={styles.pagination} aria-label="Catalogue pagination">
        <button
            type="button"
            className={styles.navBtn}
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Previous page"
        >
            &lt; Prev
        </button>

        <div className={styles.pageList}>
            {getPageNumbers().map((pageItem, idx) =>
            pageItem === '...' ? (
                <span key={`ellipsis-${idx}`} className={styles.ellipsis}>
                    ...
                </span>
            ) : (
                <button
                key={pageItem} type="button" className={`${styles.pageBtn} ${
                    pageItem === currentPage ? styles.active : ''
                }`} onClick={() => onPageChange(pageItem)}
                aria-current={pageItem === currentPage ? 'page' : undefined}>
                {pageItem}
                </button>
            )
            )}
        </div>

        <button type="button" className={styles.navBtn} disabled={currentPage >= totalPages} 
        onClick={() => onPageChange(currentPage + 1)} aria-label="Next page">
            Next &gt;
        </button>
        </nav>
    );
}