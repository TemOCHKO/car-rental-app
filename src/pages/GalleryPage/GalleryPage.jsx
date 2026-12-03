import React, { useState, useRef, useCallback, useEffect } from "react";
import { GalleryStaticText } from '../../components/GalleryStaticText/GalleryStaticText';
import { GallerySlider } from '../../components/GallerySlider/GallerySlider';
import styles from './GalleryPage.module.scss';

export function GalleryPage() {
    return (
        <section className={styles.galleryContainer}>
            <div className={styles.leftColumn}>
                <GalleryStaticText />
            </div>
            <div className={styles.rightColumn}>
                <GallerySlider />
            </div>
        </section>
    );
}