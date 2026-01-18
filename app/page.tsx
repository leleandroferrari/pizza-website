"use client";

import { motion } from "framer-motion";
import PizzaCanvas from "@/components/PizzaCanvas";
import Testimonials from "@/components/Testimonials";
import SolidSection from "@/components/SolidSection";
import Marquee from "@/components/Marquee";

export default function Home() {
  return (
    <main className="relative bg-[#050505] min-h-screen font-sans selection:bg-[#D4AF37] selection:text-black">
      {/* Background Canvas (Fixed z-0) */}
      <PizzaCanvas />

      {/* --- BEAT A: THE VOID (Dark) --- */}
      {/* Scrollable whitespace to drive the first part of the animation */}
      <section className="relative z-10 h-[220vh] flex flex-col justify-start items-center pt-[30vh]">
        <div className="fixed top-8 left-8 z-50 mix-blend-difference">
          <span className="text-white font-medium tracking-widest text-xs border border-white/20 px-3 py-1 rounded-full backdrop-blur-md">
            L'ORO DI NAPOLI
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center px-4"
        >
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-[var(--color-heading)] mb-6">
            THE ALCHEMY OF <br />
            <span className="font-serif italic font-light text-[#D4AF37]">NEAPOLITAN FIRE</span>
          </h1>
          <p className="text-white/60 max-w-md mx-auto text-sm md:text-base leading-relaxed tracking-wide">
            The gold standard of Neapolitan heritage. <br />
            Experience the transformation.
          </p>
        </motion.div>
      </section>

      {/* --- SEPARATOR: LIGHT BREAK --- */}
      <Marquee text="48HR FERMENTATION • SAN MARZANO DOP • 00 FLOUR" />

      {/* --- BEAT B: THE TRADITION (Light) --- */}
      {/* Covers the canvas, pausing the visual flow to tell the ingredient story */}
      <SolidSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 py-12">
          <div className="flex flex-col justify-center">
            <h2 className="text-6xl md:text-8xl font-serif text-[var(--color-ink)] mb-8 leading-[0.9]">
              Weightless <br />
              <span className="italic text-gray-400">Structure</span>
            </h2>
            <p className="text-lg md:text-xl leading-relaxed text-gray-600 max-w-md">
              A cellular structure designed for digestion.
              Time is our most expensive ingredient.
              Slow-fermented dough that defies gravity.
            </p>
          </div>
          <div className="flex flex-col gap-12 justify-center border-l border-black/10 pl-8 md:pl-16">
            <div>
              <h3 className="text-xs font-bold tracking-widest uppercase mb-2">The Flour</h3>
              <p className="font-serif text-3xl text-[var(--color-ink)]">Caputo red, milled slow.</p>
            </div>
            <div>
              <h3 className="text-xs font-bold tracking-widest uppercase mb-2">The Water</h3>
              <p className="font-serif text-3xl text-[var(--color-ink)]">72% Hydration.</p>
            </div>
            <div>
              <h3 className="text-xs font-bold tracking-widest uppercase mb-2">The Salt</h3>
              <p className="font-serif text-3xl text-[var(--color-ink)]">Sicilian sea salt.</p>
            </div>
          </div>
        </div>
      </SolidSection>

      <Marquee text="500°C HEAT • 60 SECONDS • LEOPARD SPOTTED AESTHETIC" />

      {/* --- BEAT C: THE FIRE (Dark) --- */}
      {/* We re-emerge into the dark. The pizza should be fully assembled and firing now. */}
      {/* Increased height to allow time to watch the firing sequence */}
      <section className="relative z-10 h-[250vh] flex items-center justify-start px-6 md:px-24">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-lg"
        >
          <h2 className="text-4xl md:text-7xl font-bold text-[var(--color-heading)] mb-6 tracking-tight">
            VESUVIAN <span className="font-serif text-[#ff4400] italic">FIRE</span>
          </h2>
          <div className="h-px w-24 bg-[#ff4400] mb-6" />
          <p className="text-[var(--color-foreground)] text-lg leading-relaxed font-light">
            Blistered at 500°C. <br />
            A violent, beautiful transformation that occurs in exactly 60 seconds.
          </p>
        </motion.div>
      </section>

      {/* --- BEAT D: THE ORDER (Light) --- */}
      <SolidSection className="!pb-0">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-8xl font-serif text-[var(--color-ink)] mb-6">
            The Critics
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Our pizza has been recognized by the most prestigious guides.
          </p>
        </div>

        <Testimonials />

        <div className="mt-32 border-t border-black/10">
          <div className="grid grid-cols-1 md:grid-cols-2 min-h-[50vh]">
            <div className="flex flex-col justify-center items-center p-12 border-r border-black/5">
              <h3 className="text-4xl font-serif mb-6">Delivery</h3>
              <p className="text-gray-500 mb-8 max-w-xs text-center">
                Enjoy the masterpiece in the comfort of your home.
              </p>
              <button className="px-8 py-4 bg-black text-white hover:bg-[#D4AF37] transition-colors rounded-full text-sm font-bold tracking-widest uppercase">
                Order on UberEats
              </button>
            </div>
            <div className="flex flex-col justify-center items-center p-12 bg-black text-[#F5F5F0]">
              <h3 className="text-4xl font-serif mb-6 text-white">Collection</h3>
              <p className="text-white/60 mb-8 max-w-xs text-center">
                Visit our laboratory and see the oven fire yourself.
              </p>
              <button className="px-8 py-4 bg-white text-black hover:bg-[#D4AF37] hover:text-white transition-colors rounded-full text-sm font-bold tracking-widest uppercase">
                Schedule Pickup
              </button>
            </div>
          </div>
        </div>
      </SolidSection>

      {/* Footer */}
      <footer className="relative z-20 bg-black text-white/30 py-6 text-center text-[10px] tracking-widest uppercase">
        <p>&copy; 2024 L'Oro di Napoli. The Alchemy of Fire.</p>
      </footer>
    </main>
  );
}
