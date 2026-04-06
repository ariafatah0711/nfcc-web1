import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MatrixRain from "@/components/MatrixRain";
import ScrollProgress from "@/components/ScrollProgress";
import TiltCard from "@/components/TiltCard";
import { teamData } from "@/lib/content";

const Team = () => {
  const [activeYear, setActiveYear] = useState(teamData[0].year);
  const currentTeam = teamData.find((t) => t.year === activeYear);

  return (
    <div className="min-h-screen bg-background relative">
      <MatrixRain />
      <ScrollProgress />
      <Navbar />

      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <p className="font-mono text-primary text-sm mb-2">~/team</p>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground glow-text mb-4">
              Our <span className="text-primary">Team</span>
            </h1>
            <p className="text-muted-foreground max-w-xl">
              The people behind NFCC. Meet our management team across the years.
            </p>
          </motion.div>

          {/* Year Filter */}
          <div className="flex gap-2 mb-10">
            {teamData.map((t) => (
              <button
                key={t.year}
                onClick={() => setActiveYear(t.year)}
                className={`px-5 py-2 rounded-lg border font-mono text-sm transition-all ${
                  activeYear === t.year
                    ? "bg-primary text-primary-foreground border-primary shadow-[0_0_20px_hsl(var(--primary)/0.3)]"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {t.year}
              </button>
            ))}
          </div>

          {/* Members Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeYear}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6"
            >
              {currentTeam?.members.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <TiltCard className="border border-border rounded-lg bg-card/60 backdrop-blur-sm p-6 text-center hover:border-primary/40 transition-colors">
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-20 h-20 mx-auto rounded-full border-2 border-primary/30 mb-4 bg-muted"
                    />
                    <h3 className="text-sm font-bold text-foreground">{member.name}</h3>
                    <p className="text-xs font-mono text-primary mt-1">{member.role}</p>
                  </TiltCard>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Team;
