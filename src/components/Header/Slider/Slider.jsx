import React, { useState, useRef, useCallback, useEffect } from "react";
import { gsap } from "gsap";
import styles from './Slider.module.scss';
import heroImg from "../../../assets/hero.png";
import carsImg from "../../../assets/autopark.jpg";
import trustImg from "../../../assets/trust.jpg";
import cascoImg from "../../../assets/casco.jpg";
import keysImg from "../../../assets/keys.jpg";
import supportImg from "../../../assets/support.jpg";

const sliderData = [
    { id: 1, title: "Over 120 Modern Vehicles Ready to Drive", imgSrc: carsImg }, 
    { id: 2, title: "Trusted by Over 10,000 Drivers Last Year", imgSrc: trustImg }, 
    { id: 3, title: "Comprehensive CASCO & OSAGO Included", imgSrc: cascoImg }, 
    { id: 4, title: "Keys in Your Hand in 15 Minutes", imgSrc: keysImg }, 
    { id: 5, title: "24/7 Support Wherever the Road Takes You", imgSrc: supportImg }, 
]; 

export function Slider() {
    const [currentSlide, setCurrentSlide] = useState(3);
    const slidesRef = useRef([]);
    const intervalRef = useRef(null);

    const removeActiveClasses = useCallback(() => {
        return new Promise((resolve) => {
            slidesRef.current.forEach((slide) => {
                if (!slide) return;
                gsap.killTweensOf(slide);
                gsap.to(slide, {
                    flex: 1, 
                    ease: "none", 
                });
            });
            setTimeout(() => resolve(), 100);
        });
    }, []);

    const setActiveSlide = useCallback((index) => {
        removeActiveClasses().then(() => {
            const slide = slidesRef.current[index];
            if (!slide) return;
            gsap.to(slide, {
                flex: 4, 
                duration: 2, 
                // ease: "elastic.out(1, 0.3)"
            });
            setCurrentSlide(index);
        });
    }, [removeActiveClasses]);

    const startAutoPlay = useCallback(() => {
        intervalRef.current = setInterval(() => {
            setCurrentSlide((slide) => (slide + 1) % sliderData.length);
        }, 8000);
    }, []);

    const resetAutoPlay = useCallback(() => {
        clearInterval(intervalRef.current);
        startAutoPlay();
    }, [startAutoPlay]);
    
    useEffect(() => {
        setActiveSlide(currentSlide);
        startAutoPlay();

        return () => clearInterval(intervalRef.current);
    }, [currentSlide, setActiveSlide, startAutoPlay]);

    return (
        <main className={styles.slider}>
            {sliderData.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`${styles.slide} ${index === currentSlide ? styles.active : ""}`}
                    ref={(el) => (slidesRef.current[index] = el)}
                    onClick={() => {
                        setActiveSlide(index);
                        resetAutoPlay();
                    }}
                >
                    <h1>{slide.title}</h1>
                    <img src={slide.imgSrc} alt={slide.title} />
                </div>
            ))}
        </main>
    );
}