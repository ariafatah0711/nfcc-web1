import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import GlitchText from "./GlitchText";
import TypingText from "./TypingText";
import MagneticButton from "./MagneticButton";

const HeroSection = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  // Parallax mouse effect
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!parallaxRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      parallaxRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  // Animated grid
  useEffect(() => {
    if (gridRef.current) {
      gsap.to(gridRef.current, {
        backgroundPosition: "60px 60px",
        duration: 15,
        repeat: -1,
        ease: "none",
      });
    }
  }, []);

  // GSAP entrance
  useEffect(() => {
    if (!heroRef.current) return;
    const tl = gsap.timeline();
    tl.fromTo(
      heroRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5 }
    );
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated grid */}
      <div ref={gridRef} className="absolute inset-0 cyber-grid opacity-40" />

      {/* Multiple radial glows for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(160_100%_50%/0.1)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(270_80%_60%/0.06)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(185_100%_50%/0.06)_0%,transparent_50%)]" />

      {/* Scanline overlay */}
      <div className="absolute inset-0 scanline pointer-events-none" />

      {/* Decorative floating elements */}
      <div ref={parallaxRef} className="absolute inset-0 pointer-events-none" style={{ transition: "transform 0.3s ease-out" }}>
        {/* Floating code blocks */}
        <div className="absolute top-[15%] left-[8%] font-mono text-xs text-primary/15 rotate-[-8deg]" style={{ animation: "float 6s ease-in-out infinite" }}>
          {"{"} exploit: true {"}"}
        </div>
        <div className="absolute top-[25%] right-[10%] font-mono text-xs text-accent/15 rotate-[5deg]" style={{ animation: "float 8s ease-in-out infinite 1s" }}>
          0x4E464343
        </div>
        <div className="absolute bottom-[30%] left-[12%] font-mono text-xs text-secondary/15 rotate-[3deg]" style={{ animation: "float 7s ease-in-out infinite 2s" }}>
          chmod 777
        </div>
        <div className="absolute bottom-[20%] right-[15%] font-mono text-xs text-primary/15 rotate-[-4deg]" style={{ animation: "float 9s ease-in-out infinite 0.5s" }}>
          ssh root@nfcc
        </div>
        {/* Geometric shapes */}
        <div
          className="absolute top-[20%] right-[25%] w-32 h-32 border border-primary/10 rotate-45"
          style={{ animation: "float 10s ease-in-out infinite" }}
        />
        <div
          className="absolute bottom-[25%] left-[20%] w-20 h-20 border border-accent/10 rotate-12"
          style={{ animation: "float 8s ease-in-out infinite 3s" }}
        />
      </div>

      <div ref={heroRef} className="container relative z-10 px-6 text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
          className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 mb-8 backdrop-blur-sm"
        >
          <span className="h-2 w-2 rounded-full bg-primary" style={{ animation: "pulse-glow 2s ease-in-out infinite" }} />
          <span className="text-xs font-mono text-primary">
            <TypingText text="system.init → NFCC_v2.0 loaded" delay={500} speed={30} />
          </span>
        </motion.div>

        {/* Main headline with glitch */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight leading-[1.1] mb-6"
        >
          <span className="text-foreground">Building Future</span>
          <br />
          <GlitchText className="text-primary glow-text">
            Cybersecurity Experts
          </GlitchText>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="max-w-2xl mx-auto text-muted-foreground text-lg md:text-xl mb-12 leading-relaxed"
        >
          A student-driven community dedicated to learning, practicing, and
          advancing cybersecurity skills through workshops, CTF competitions,
          and real-world research.
        </motion.p>

        {/* CTAs with magnetic effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <MagneticButton>
            <a
              href="#join"
              className="group relative inline-flex items-center gap-2 rounded-md bg-primary px-10 py-4 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:shadow-[0_0_40px_hsl(160_100%_50%/0.5)] overflow-hidden"
            >
              {/* Animated border sweep */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative font-mono">&gt;_</span>
              <span className="relative">Join Us</span>
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="#programs"
              className="group inline-flex items-center gap-2 rounded-md border border-border px-10 py-4 text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary hover:shadow-[0_0_20px_hsl(160_100%_50%/0.15)]"
            >
              Explore Programs
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </MagneticButton>
        </motion.div>

        {/* Terminal block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mt-20 max-w-lg mx-auto text-left rounded-lg border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden"
        >
          {/* Terminal header */}
          <div className="flex items-center gap-2 px-4 py-2 border-b border-border/50 bg-muted/30">
            <div className="w-3 h-3 rounded-full bg-destructive/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-primary/60" />
            <span className="ml-2 text-[10px] font-mono text-muted-foreground/50">nfcc@terminal</span>
          </div>
          <div className="p-4 font-mono text-xs text-muted-foreground/70 space-y-1.5">
            <div>
              <span className="text-primary/70">$</span>{" "}
              <TypingText text="nmap -sV --script=vuln target.nfcc.id" delay={2200} speed={25} className="text-foreground/60" />
            </div>
            <div className="text-primary/40">
              <TypingText text="[+] Scanning 200+ active members..." delay={3500} speed={20} />
            </div>
            <div className="text-accent/40">
              <TypingText text="[+] 50+ events completed successfully" delay={4500} speed={20} />
            </div>
            <div className="text-secondary/40">
              <TypingText text="[+] 10+ CTF victories secured" delay={5500} speed={20} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
