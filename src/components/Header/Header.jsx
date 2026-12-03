import React, { useState, useRef, useCallback, useEffect } from "react";
import { Slider } from './Slider/Slider';
import { TopPanel } from './TopPanel/TopPanel';

export function Header() {
    return (
        <div>
            <TopPanel />
            <Slider />
        </div>
    
    );
}