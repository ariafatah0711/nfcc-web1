import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MatrixRain from "@/components/MatrixRain";
import ScrollProgress from "@/components/ScrollProgress";
import { galleryData, galleryEvents } from "@/lib/content";

const years = [2026, 2025, 2024];

const Gallery = () => {
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);

  const filtered = galleryData.filter((item) => {
    if (selectedYear && item.year !== selectedYear) return false;
    if (selectedEvent && item.event !== selectedEvent) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-background relative">
      <MatrixRain />
      <ScrollProgress />
      <Navbar />

      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <p className="font-mono text-primary text-sm mb-2">~/gallery</p>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground glow-text mb-4">
              Event <span className="text-primary">Gallery</span>
            </h1>
            <p className="text-muted-foreground max-w-xl">
              Moments captured from our events, competitions, and community gatherings.
            </p>
          </motion.div>

          {/* Filters */}
          <div className="flex flex-wrap gap-6 mb-10">
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-mono text-muted-foreground self-center mr-1">Year:</span>
              <button
                onClick={() => setSelectedYear(null)}
                className={`px-3 py-1 rounded-full border font-mono text-xs transition-all ${
                  !selectedYear ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/50"
                }`}
              >
                All
              </button>
              {years.map((y) => (
                <button
                  key={y}
                  onClick={() => setSelectedYear(y)}
                  className={`px-3 py-1 rounded-full border font-mono text-xs transition-all ${
                    selectedYear === y ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  {y}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-mono text-muted-foreground self-center mr-1">Event:</span>
              <button
                onClick={() => setSelectedEvent(null)}
                className={`px-3 py-1 rounded-full border font-mono text-xs transition-all ${
                  !selectedEvent ? "bg-accent text-accent-foreground border-accent" : "border-border text-muted-foreground hover:border-accent/50"
                }`}
              >
                All
              </button>
              {galleryEvents.map((e) => (
                <button
                  key={e}
                  onClick={() => setSelectedEvent(e)}
                  className={`px-3 py-1 rounded-full border font-mono text-xs transition-all ${
                    selectedEvent === e ? "bg-accent text-accent-foreground border-accent" : "border-border text-muted-foreground hover:border-accent/50"
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <AnimatePresence mode="popLayout">
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative overflow-hidden rounded-lg border border-border bg-card/40"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <p className="text-sm font-bold text-foreground">{item.title}</p>
                    <p className="text-xs font-mono text-primary">{item.event} · {item.year}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground font-mono mt-12">No items match the selected filters.</p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;
