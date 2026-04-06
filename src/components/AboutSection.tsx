import { motion, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import { Eye, Target, Cpu } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TiltCard from "./TiltCard";

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: Eye,
    title: "Vision",
    description:
      "To become a leading cybersecurity community that nurtures skilled, ethical, and innovative digital defenders.",
  },
  {
    icon: Target,
    title: "Mission",
    description:
      "Empower students through hands-on training, competitive challenges, collaborative research, and real-world security practice.",
  },
  {
    icon: Cpu,
    title: "Values",
    description:
      "Integrity, continuous learning, collaboration, ethical hacking, and a passion for securing the digital world.",
  },
];

const AboutSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 80, rotateX: 3 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          end: "top 50%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 md:py-32" style={{ perspective: "1200px" }}>
      <div className="container px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="font-mono text-sm text-primary mb-3 block">
            {"// about_us"}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Who We Are
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            NFCC is a cybersecurity-focused student community at Nurul Fikri
            University, bringing together passionate learners and future security
            professionals.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {values.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard className="h-full">
                <div className="h-full rounded-lg border border-border bg-card p-8 transition-all duration-500 hover:border-primary/40 group">
                  <div className="mb-5 inline-flex rounded-md bg-primary/10 p-3 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="h-6 w-6 text-primary group-hover:drop-shadow-[0_0_8px_hsl(160,100%,50%,0.5)] transition-all" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {item.description}
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
