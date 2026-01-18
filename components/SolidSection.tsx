"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SolidSectionProps {
    children: ReactNode;
    className?: string;
    id?: string;
}

export default function SolidSection({ children, className = "", id }: SolidSectionProps) {
    return (
        <section
            id={id}
            className={`relative z-20 w-full bg-[var(--color-paper)] text-[var(--color-ink)] py-24 md:py-32 overflow-hidden ${className}`}
        >
            <div className="absolute top-0 left-0 w-full h-px bg-black/5" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-black/5" />

            {/* Editorial Grid Lines */}
            <div className="absolute inset-0 pointer-events-none flex justify-between px-6 md:px-12 max-w-7xl mx-auto opacity-10">
                <div className="w-px h-full bg-black/20" />
                <div className="w-px h-full bg-black/20" />
                <div className="w-px h-full bg-black/20" />
                <div className="w-px h-full bg-black/20" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 md:px-12">
                {children}
            </div>
        </section>
    );
}
