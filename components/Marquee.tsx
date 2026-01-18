"use client";

import { motion } from "framer-motion";

interface MarqueeProps {
    text: string;
    repeat?: number;
}

export default function Marquee({ text, repeat = 4 }: MarqueeProps) {
    return (
        <div className="relative z-20 w-full bg-[#D4AF37] text-black overflow-hidden py-3">
            <div className="flex whitespace-nowrap">
                <motion.div
                    animate={{ x: "-50%" }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 20,
                    }}
                    className="flex gap-8 px-4"
                >
                    {Array.from({ length: repeat * 2 }).map((_, i) => (
                        <span key={i} className="text-sm md:text-base font-bold tracking-widest uppercase">
                            {text} •
                        </span>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
