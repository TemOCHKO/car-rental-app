import React, { useState, useRef, useCallback, useEffect } from "react";
import { GalleryPage } from '../GalleryPage/GalleryPage';
import { FeaturedCarCatalogue } from '../../components/FeaturedCarCatalogue/FeaturedCarCatalogue';

export function HomePage() {
    return (
        <div>
            <FeaturedCarCatalogue />
            <GalleryPage />
        </div>
    );
}