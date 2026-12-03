import { useState, useEffect } from 'react';
import { getGalleryPhotos } from '../../services/galleryService';
import styles from './GallerySlider.module.scss';

const CARD_WIDTH = 300;
const CARD_GAP = 20;
const STEP = CARD_WIDTH + CARD_GAP;
const VISIBLE_CARDS = 2; 

export function GallerySlider() {
    const [slides, setSlides] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;

        async function loadSlides() {
            try {
                const photos = await getGalleryPhotos("woman steering wheel", 7);
                if (active) {
                    setSlides(photos);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadSlides();
            return () => { active = false; };
    }, []);

    if (loading) return <p>Loading gallery...</p>;
    if (!slides.length) return null;

    const maxIndex = Math.max(0, slides.length - VISIBLE_CARDS);

    const handlePrev = () => {
        setCurrentIndex((prev) => Math.max(0, prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
    };

    return (
        <div className={styles.sliderWrapper}>
            <div className={styles.viewport}>
                <div
                className={styles.track}
                style={{
                    transform: `translateX(-${currentIndex * STEP}px)`,
                }}
                >
                {slides.map((item) => (
                    <article key={item.id} className={styles.card}>
                    <img src={item.image} alt={item.title} className={styles.bgImage} />
                    <div className={styles.overlay} />

                    </article>
                ))}
                </div>
            </div>

            <div className={styles.controlsBar}>
                <span className={styles.label}>UNIQUE EXPERIENCES</span>

                <div className={styles.arrows}>
                    <button type="button" onClick={handlePrev} disabled={currentIndex === 0} className={styles.circleBtn} aria-label="Previous slide">
                        &lt;
                    </button>
                    <button type="button" onClick={handleNext} disabled={currentIndex >= maxIndex} className={styles.circleBtn} aria-label="Next slide">
                        &gt;
                    </button>
                </div>
            </div>
        </div>
    );
}