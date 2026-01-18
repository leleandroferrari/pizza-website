"use client";

import { useRef, useEffect } from "react";
import { useScroll, useTransform, useSpring, useMotionValueEvent } from "framer-motion";
import { useImagePreloader } from "./useImagePreloader";

const FRAME_COUNT = 120;

export default function PizzaCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { images, loaded } = useImagePreloader(FRAME_COUNT);
    const { scrollYProgress } = useScroll();

    // Smooth out the scroll progress
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 50,
        damping: 20,
        restDelta: 0.001
    });

    // Map 0-1 scroll progress to 0-(FRAME_COUNT-1)
    const frameIndex = useTransform(smoothProgress, [0, 1], [0, FRAME_COUNT - 1]);

    // Render loop
    useEffect(() => {
        if (!loaded) return;

        const render = (index: number) => {
            const canvas = canvasRef.current;
            if (!canvas) return;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            const i = Math.floor(index);
            const image = images[i];
            if (!image) return;

            // Handle responsiveness: object-fit: contain
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const imgRatio = image.width / image.height;
            const canvasRatio = canvas.width / canvas.height;

            let drawWidth, drawHeight, offsetX, offsetY;

            if (canvasRatio > imgRatio) {
                // Canvas is wider than image
                drawHeight = canvas.height;
                drawWidth = canvas.height * imgRatio;
                offsetX = (canvas.width - drawWidth) / 2;
                offsetY = 0;
            } else {
                // Canvas is taller than image
                drawWidth = canvas.width;
                drawHeight = canvas.width / imgRatio;
                offsetX = 0;
                offsetY = (canvas.height - drawHeight) / 2;
            }

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
        };

        // Initial render
        render(0);

        // Subscribe to spring changes
        const unsubscribe = frameIndex.on("change", (latest) => {
            requestAnimationFrame(() => render(latest));
        });

        return () => unsubscribe();
    }, [loaded, frameIndex, images]);

    if (!loaded) {
        return (
            <div className="fixed inset-0 flex items-center justify-center bg-[#050505] z-50">
                <div className="text-white/60 text-sm tracking-widest uppercase animate-pulse">
                    Loading Application...
                </div>
            </div>
        );
    }

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full object-contain pointer-events-none z-0"
        />
    );
}
