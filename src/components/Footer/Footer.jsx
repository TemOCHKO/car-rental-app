import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import styles from './Footer.module.scss';


const OFFICE_COORDS = [50.35, 30.28];

export function Footer() {
    const mapContainerRef = useRef(null);

    useEffect(() => {
        if (!mapContainerRef.current) return;

        const map = L.map(mapContainerRef.current, {
            center: OFFICE_COORDS,
            zoom: 10,
            scrollWheelZoom: true,
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
        }).addTo(map);

        L.marker(OFFICE_COORDS)
        .addTo(map)
        .bindPopup('<strong>RentIt Kyiv Office</strong><br/>Khreshchatyk St, 22')
        .openPopup();

        return () => {
            map.remove();
        };
    }, []);

    return (
        <footer className={styles.contactSection} id="contacts">
        <div className={styles.headerBlock}>
            <h2 className={styles.heading}>CONTACT US</h2>
            <span className={styles.accentLine} />
            <p className={styles.subtext}>
                Reach out to reserve your vehicle, arrange airport delivery, or ask about our fleet and insurance terms.
            </p>
        </div>

        <div className={styles.splitContainer}>
            <div className={styles.infoGrid}>
                <div className={styles.infoBox}>
                    <h3>ADDRESS:</h3>
                    <p>Khreshchatyk St, 22</p>
                    <p>Kyiv, Ukraine, 01001</p>
                </div>

                <div className={styles.infoBox}>
                    <h3>EMAIL:</h3>
                    <a href="mailto:info@rentit.ua">info@rentit.ua</a>
                    <a href="mailto:support@rentit.ua">support@rentit.ua</a>
                </div>

                <div className={styles.infoBox}>
                    <h3>CALL US:</h3>
                    <a>+38 (044) 123-45-67</a>
                    <a>+38 (067) 987-65-43</a>
                </div>

                <div className={styles.infoBox}>
                    <p className={styles.contactCopy}>
                        Available daily 08:00 - 22:00. 24/7 pickup at Boryspil &amp; Zhuliany airports.
                    </p>
                    <div className={styles.socials}>
                    <a href="#telegram" aria-label="Telegram">TG</a>
                    <a href="#instagram" aria-label="Instagram">IG</a>
                    <a href="#facebook" aria-label="Facebook">FB</a>
                    <a href="#viber" aria-label="Viber">VB</a>
                    </div>
                </div>
                </div>

                <div className={styles.mapPanel}>
                <div ref={mapContainerRef} className={styles.leafletMap} />
            </div>
        </div>
        </footer>
    );
}