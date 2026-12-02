import { Link } from 'react-router-dom';
import styles from './GalleryStaticText.module.scss';

export function GalleryStaticText() {

    return (
        <>
            <h1 className={styles.galleryTitle}>Experience driving like you should!</h1>
            <div className={styles.secondaryText}>Loeohfiwh hioheih hewifhoiwehf ihweoihhf weihiohw ihfioehwf</div>
            <Link to="/cars" className={styles.exploreBtn}>
                Explore cars
            </Link>
        </>
    );
}