import { motion, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import {
  GraduationCap,
  Flag,
  Presentation,
  FlaskConical,
  Code2,
  Bug,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TiltCard from "./TiltCard";

gsap.registerPlugin(ScrollTrigger);

const programs = [
  {
    icon: GraduationCap,
    title: "Workshop & Training",
    description: "Hands-on sessions covering offensive security, network defense, cryptography, and more.",
    glow: "160 100% 50%",
    borderHover: "hover:border-primary/40",
    iconBg: "bg-primary/10 text-primary group-hover:bg-primary/20",
  },
  {
    icon: Flag,
    title: "CTF Competitions",
    description: "Capture The Flag challenges to sharpen problem-solving and hacking skills competitively.",
    glow: "185 100% 50%",
    borderHover: "hover:border-accent/40",
    iconBg: "bg-accent/10 text-accent group-hover:bg-accent/20",
  },
  {
    icon: Presentation,
    title: "Seminar & Webinar",
    description: "Expert talks and panel discussions on trending cybersecurity topics and career paths.",
    glow: "270 80% 60%",
    borderHover: "hover:border-secondary/40",
    iconBg: "bg-secondary/10 text-secondary group-hover:bg-secondary/20",
  },
  {
    icon: FlaskConical,
    title: "Research Projects",
    description: "Collaborative research on vulnerabilities, malware analysis, and emerging threats.",
    glow: "160 100% 50%",
    borderHover: "hover:border-primary/40",
    iconBg: "bg-primary/10 text-primary group-hover:bg-primary/20",
  },
  {
    icon: Code2,
    title: "Bootcamp",
    description: "Intensive training programs for beginners to advanced practitioners in cybersecurity.",
    glow: "185 100% 50%",
    borderHover: "hover:border-accent/40",
    iconBg: "bg-accent/10 text-accent group-hover:bg-accent/20",
  },
  {
    icon: Bug,
    title: "Bug Bounty Program",
    description: "Practice responsible disclosure through simulated and real-world bug bounty environments.",
    glow: "270 80% 60%",
    borderHover: "hover:border-secondary/40",
    iconBg: "bg-secondary/10 text-secondary group-hover:bg-secondary/20",
  },
];

const ProgramsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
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
    <section id="programs" ref={sectionRef} className="relative py-24 md:py-32">
      <div className="container px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="font-mono text-sm text-primary mb-3 block">
            {"// programs"}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            What We Do
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            From beginner workshops to advanced research — we offer diverse
            programs to grow your cybersecurity expertise.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, i) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.1 + i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <TiltCard glowColor={program.glow}>
                <div className={`group cursor-pointer rounded-lg border border-border bg-card p-7 transition-all duration-500 ${program.borderHover}`}>
                  <div className={`mb-5 inline-flex rounded-md p-3 transition-colors ${program.iconBg}`}>
                    <program.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {program.description}
                  </p>
                  <div className="mt-4 font-mono text-xs text-primary/60 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    → learn_more
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
