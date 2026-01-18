"use client";

import { motion } from "framer-motion";

const testimonials = [
    {
        text: "This isn't pizza. It's a religious experience. The 48-hour fermentation creates a crust that disappears on your tongue.",
        author: "Alessandro Rossi",
        role: "Michelin Guide Reviewer",
    },
    {
        text: "I travelled from New York just for this. The 'alchemy' isn't marketing—it's physics. Absolutely perfect leopard spotting.",
        author: "Elena Moretti",
        role: "Food Critic, La Repubblica",
    },
    {
        text: "Simple ingredients exalted to their highest form. A masterclass in Neapolitan tradition meets modern precision.",
        author: "Chef Marco Pierre",
        role: "Executive Chef",
    },
];

export default function Testimonials() {
    return (
        <div className="relative z-10 px-0 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((t, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: i * 0.2 }}
                        className="border border-black/5 bg-white p-8 hover:shadow-xl transition-shadow duration-500"
                    >
                        <p className="text-[var(--color-ink)] leading-relaxed italic mb-6 text-xl font-serif">
                            "{t.text}"
                        </p>
                        <div className="border-t border-black/5 pt-6">
                            <h4 className="text-[var(--color-ink)] text-sm font-bold tracking-wide border-l-2 border-[#D4AF37] pl-3">
                                {t.author.toUpperCase()}
                            </h4>
                            <p className="text-gray-400 text-xs mt-1 pl-3.5 tracking-wider">
                                {t.role.toUpperCase()}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
