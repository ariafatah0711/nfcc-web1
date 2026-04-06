import { motion, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "./MagneticButton";
import GlitchText from "./GlitchText";

gsap.registerPlugin(ScrollTrigger);

const CTASection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, scale: 0.95, y: 40 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section id="join" ref={sectionRef} className="relative py-24 md:py-32">
      <div className="container px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-xl border border-primary/20 bg-card p-12 md:p-16 text-center"
        >
          {/* Background effects */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(160_100%_50%/0.08)_0%,transparent_70%)]" />
          <div className="absolute inset-0 cyber-grid opacity-10" />

          {/* Animated corner accents */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-primary/30" />
          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-primary/30" />
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-primary/30" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-primary/30" />

          <div className="relative z-10">
            <span className="font-mono text-sm text-primary mb-4 block">
              {"// join_the_community"}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Ready to{" "}
              <GlitchText className="text-primary glow-text">Level Up</GlitchText>
              ?
            </h2>
            <p className="max-w-xl mx-auto text-muted-foreground text-lg mb-10">
              Whether you're a beginner or experienced, NFCC welcomes everyone
              passionate about cybersecurity. Join us and start your journey.
            </p>

            <MagneticButton className="inline-block">
              <Link
                to="/join"
                className="group relative inline-flex items-center gap-2 rounded-md bg-primary px-12 py-4 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:shadow-[0_0_50px_hsl(160_100%_50%/0.5)] overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative font-mono">&gt;_</span>
                <span className="relative">Join NFCC Now</span>
              </Link>
            </MagneticButton>

            {/* Stats */}
            <div className="mt-14 grid grid-cols-3 gap-6 max-w-md mx-auto">
              {[
                { value: "200+", label: "Members" },
                { value: "50+", label: "Events" },
                { value: "10+", label: "CTF Wins" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-primary glow-text font-mono">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 font-mono">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
