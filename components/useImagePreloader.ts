"use client";

import { useState, useEffect } from "react";

export function useImagePreloader(frameCount: number) {
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        let loadedCount = 0;
        const imgArray: HTMLImageElement[] = [];

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            img.src = `/frames/${i}.jpg`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === frameCount) {
                    setLoaded(true);
                }
            };
            imgArray.push(img);
        }

        setImages(imgArray);
    }, [frameCount]);

    return { images, loaded };
}
