import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface OrgNode {
  id: string;
  label: string;
  shortLabel?: string;
  glow?: "primary" | "accent" | "purple";
}

const divisions: OrgNode[] = [
  { id: "re", label: "RE", shortLabel: "Research & Education", glow: "purple" },
  { id: "hrd", label: "HRD", shortLabel: "Human Resources Development", glow: "accent" },
  { id: "cmd", label: "CMD", shortLabel: "Creative Media Design", glow: "primary" },
  { id: "pr", label: "PR", shortLabel: "Public Relations", glow: "accent" },
  { id: "treasurer", label: "Treasurer", shortLabel: "Treasurer", glow: "primary" },
  { id: "secretary", label: "Secretary", shortLabel: "Secretary", glow: "purple" },
];

const glowClass = (g?: string) => {
  if (g === "accent") return "glow-border-accent";
  if (g === "purple") return "glow-border-purple";
  return "glow-border";
};
const borderColor = (g?: string) => {
  if (g === "accent") return "border-accent/40";
  if (g === "purple") return "border-secondary/40";
  return "border-primary/40";
};
const textColor = (g?: string) => {
  if (g === "accent") return "text-accent";
  if (g === "purple") return "text-secondary";
  return "text-primary";
};

const NodeCard = ({
  node, delay = 0, onClick, expandable, className = "",
}: {
  node: OrgNode; delay?: number; onClick?: () => void;
  expandable?: boolean; className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.7, y: 20 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.5, delay, ease: "easeOut" }}
    whileHover={{ scale: 1.08 }}
    onClick={onClick}
    className={`
      relative px-4 py-2.5 md:px-6 md:py-3 rounded-lg border backdrop-blur-sm
      bg-card/70 select-none transition-shadow duration-300
      hover:shadow-[0_0_30px_hsl(var(--primary)/0.35)]
      ${borderColor(node.glow)} ${glowClass(node.glow)}
      ${expandable ? "cursor-pointer" : "cursor-default"} ${className}
    `}
  >
    <span
      className={`absolute inset-0 rounded-lg animate-[pulse-glow_3s_ease-in-out_infinite] border ${borderColor(node.glow)} pointer-events-none`}
      style={{ animationDelay: `${delay * 1000}ms` }}
    />
    <span className={`font-mono font-bold text-xs md:text-sm tracking-wide ${textColor(node.glow)}`}>
      {node.label}
    </span>
    {node.shortLabel && (
      <span className="block text-[10px] text-muted-foreground font-mono mt-0.5">{node.shortLabel}</span>
    )}
  </motion.div>
);

/* ------------------------------------------------------------------ */
/*  Enhanced Vertical Connector with data-flow particles              */
/* ------------------------------------------------------------------ */
const VLine = ({ delay = 0, level = 1 }: { delay?: number; level?: number }) => {
  const lineRef = useRef<SVGLineElement>(null);
  const particleRef = useRef<SVGCircleElement>(null);
  const glowLineRef = useRef<SVGLineElement>(null);
  const strokeW = level === 1 ? 4 : 3;
  const color = level === 1 ? "hsl(160,100%,50%)" : "hsl(185,100%,50%)";
  const uid = useRef(`vl-${Math.random().toString(36).slice(2, 8)}`).current;

  useEffect(() => {
    const el = lineRef.current;
    const glowEl = glowLineRef.current;
    const dot = particleRef.current;
    if (!el || !glowEl || !dot) return;

    el.style.strokeDasharray = "50";
    el.style.strokeDashoffset = "50";
    glowEl.style.strokeDasharray = "50";
    glowEl.style.strokeDashoffset = "50";

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
      tl.to([el, glowEl], { strokeDashoffset: 0, duration: 0.7, delay, ease: "power2.out" });
      tl.fromTo(dot, { attr: { cy: 2 }, opacity: 0 }, { attr: { cy: 48 }, opacity: 1, duration: 0.5, ease: "power1.in" }, `-=0.3`);
      // looping particle
      gsap.to(dot, {
        attr: { cy: 48 },
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: delay + 0.8,
      });
    });
    return () => ctx.revert();
  }, [delay]);

  return (
    <svg className="w-6 h-12 mx-auto" viewBox="0 0 24 50" fill="none">
      <defs>
        <filter id={`gV-${uid}`}>
          <feGaussianBlur stdDeviation="3" result="b1" />
          <feGaussianBlur stdDeviation="6" result="b2" />
          <feMerge>
            <feMergeNode in="b2" />
            <feMergeNode in="b1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id={`pg-${uid}`}>
          <stop offset="0%" stopColor={color} stopOpacity="1" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* outer glow line */}
      <line ref={glowLineRef} x1={12} y1={2} x2={12} y2={48} stroke={color} strokeWidth={strokeW + 4} strokeOpacity={0.15} filter={`url(#gV-${uid})`} />
      {/* core line */}
      <line ref={lineRef} x1={12} y1={2} x2={12} y2={48} stroke={color} strokeWidth={strokeW} strokeOpacity={0.95} filter={`url(#gV-${uid})`} />
      {/* travelling particle */}
      <circle ref={particleRef} cx={12} cy={2} r={3} fill={`url(#pg-${uid})`} opacity={0} />
    </svg>
  );
};

const NFCCToPairConnector = ({ delay = 0 }: { delay?: number }) => {
  const trunkRef = useRef<SVGLineElement>(null);
  const glowTrunkRef = useRef<SVGLineElement>(null);
  const leftRef = useRef<SVGPathElement>(null);
  const rightRef = useRef<SVGPathElement>(null);
  const glowLeftRef = useRef<SVGPathElement>(null);
  const glowRightRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const trunk = trunkRef.current;
    const glowTrunk = glowTrunkRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    const glowLeft = glowLeftRef.current;
    const glowRight = glowRightRef.current;

    if (!trunk || !glowTrunk || !left || !right || !glowLeft || !glowRight) return;

    trunk.style.strokeDasharray = "34";
    trunk.style.strokeDashoffset = "34";
    glowTrunk.style.strokeDasharray = "34";
    glowTrunk.style.strokeDashoffset = "34";

    const leftLen = left.getTotalLength();
    const rightLen = right.getTotalLength();

    [left, glowLeft].forEach((el) => {
      el.style.strokeDasharray = `${leftLen}`;
      el.style.strokeDashoffset = `${leftLen}`;
    });
    [right, glowRight].forEach((el) => {
      el.style.strokeDasharray = `${rightLen}`;
      el.style.strokeDashoffset = `${rightLen}`;
    });

    const tl = gsap.timeline({ scrollTrigger: { trigger: trunk, start: "top 85%" } });
    tl.to([trunk, glowTrunk], {
      strokeDashoffset: 0,
      duration: 0.4,
      delay,
      ease: "power2.out",
    });
    tl.to([left, glowLeft, right, glowRight], {
      strokeDashoffset: 0,
      duration: 0.65,
      ease: "power2.inOut",
      stagger: 0.06,
    });
  }, [delay]);

  return (
    <svg className="w-[280px] h-20 md:w-[420px] md:h-24" viewBox="0 0 420 96" fill="none" preserveAspectRatio="xMidYMid meet">
      <defs>
        <filter id="nfccPairGlow">
          <feGaussianBlur stdDeviation="4" result="b1" />
          <feGaussianBlur stdDeviation="8" result="b2" />
          <feMerge>
            <feMergeNode in="b2" />
            <feMergeNode in="b1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <line ref={glowTrunkRef} x1="210" y1="2" x2="210" y2="36" stroke="hsl(160,100%,50%)" strokeWidth="8" strokeOpacity="0.2" filter="url(#nfccPairGlow)" />
      <line ref={trunkRef} x1="210" y1="2" x2="210" y2="36" stroke="hsl(160,100%,50%)" strokeWidth="4" strokeOpacity="0.95" filter="url(#nfccPairGlow)" />

      <path ref={glowLeftRef} d="M 210 36 C 190 52 150 70 100 92" stroke="hsl(160,100%,50%)" strokeWidth="8" strokeOpacity="0.2" fill="none" filter="url(#nfccPairGlow)" />
      <path ref={leftRef} d="M 210 36 C 190 52 150 70 100 92" stroke="hsl(160,100%,50%)" strokeWidth="3" strokeOpacity="0.95" fill="none" strokeLinecap="round" filter="url(#nfccPairGlow)" />

      <path ref={glowRightRef} d="M 210 36 C 230 52 270 70 320 92" stroke="hsl(160,100%,50%)" strokeWidth="8" strokeOpacity="0.2" fill="none" filter="url(#nfccPairGlow)" />
      <path ref={rightRef} d="M 210 36 C 230 52 270 70 320 92" stroke="hsl(160,100%,50%)" strokeWidth="3" strokeOpacity="0.95" fill="none" strokeLinecap="round" filter="url(#nfccPairGlow)" />
    </svg>
  );
};

const PairToExcoConnector = ({ delay = 0 }: { delay?: number }) => {
  const leftRef = useRef<SVGPathElement>(null);
  const rightRef = useRef<SVGPathElement>(null);
  const trunkRef = useRef<SVGLineElement>(null);
  const glowLeftRef = useRef<SVGPathElement>(null);
  const glowRightRef = useRef<SVGPathElement>(null);
  const glowTrunkRef = useRef<SVGLineElement>(null);

  useEffect(() => {
    const left = leftRef.current;
    const right = rightRef.current;
    const trunk = trunkRef.current;
    const glowLeft = glowLeftRef.current;
    const glowRight = glowRightRef.current;
    const glowTrunk = glowTrunkRef.current;

    if (!left || !right || !trunk || !glowLeft || !glowRight || !glowTrunk) return;

    const leftLen = left.getTotalLength();
    const rightLen = right.getTotalLength();
    [left, glowLeft].forEach((el) => {
      el.style.strokeDasharray = `${leftLen}`;
      el.style.strokeDashoffset = `${leftLen}`;
    });
    [right, glowRight].forEach((el) => {
      el.style.strokeDasharray = `${rightLen}`;
      el.style.strokeDashoffset = `${rightLen}`;
    });

    trunk.style.strokeDasharray = "34";
    trunk.style.strokeDashoffset = "34";
    glowTrunk.style.strokeDasharray = "34";
    glowTrunk.style.strokeDashoffset = "34";

    const tl = gsap.timeline({ scrollTrigger: { trigger: left, start: "top 85%" } });
    tl.to([left, glowLeft, right, glowRight], {
      strokeDashoffset: 0,
      duration: 0.65,
      delay,
      ease: "power2.inOut",
      stagger: 0.06,
    });
    tl.to([trunk, glowTrunk], {
      strokeDashoffset: 0,
      duration: 0.4,
      ease: "power2.out",
    });
  }, [delay]);

  return (
    <svg className="w-[280px] h-20 md:w-[420px] md:h-24" viewBox="0 0 420 96" fill="none" preserveAspectRatio="xMidYMid meet">
      <defs>
        <filter id="pairExcoGlow">
          <feGaussianBlur stdDeviation="4" result="b1" />
          <feGaussianBlur stdDeviation="8" result="b2" />
          <feMerge>
            <feMergeNode in="b2" />
            <feMergeNode in="b1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path ref={glowLeftRef} d="M 100 2 C 148 24 185 45 210 60" stroke="hsl(185,100%,50%)" strokeWidth="8" strokeOpacity="0.2" fill="none" filter="url(#pairExcoGlow)" />
      <path ref={leftRef} d="M 100 2 C 148 24 185 45 210 60" stroke="hsl(185,100%,50%)" strokeWidth="3" strokeOpacity="0.95" fill="none" strokeLinecap="round" filter="url(#pairExcoGlow)" />

      <path ref={glowRightRef} d="M 320 2 C 272 24 235 45 210 60" stroke="hsl(185,100%,50%)" strokeWidth="8" strokeOpacity="0.2" fill="none" filter="url(#pairExcoGlow)" />
      <path ref={rightRef} d="M 320 2 C 272 24 235 45 210 60" stroke="hsl(185,100%,50%)" strokeWidth="3" strokeOpacity="0.95" fill="none" strokeLinecap="round" filter="url(#pairExcoGlow)" />

      <line ref={glowTrunkRef} x1="210" y1="60" x2="210" y2="94" stroke="hsl(185,100%,50%)" strokeWidth="8" strokeOpacity="0.2" filter="url(#pairExcoGlow)" />
      <line ref={trunkRef} x1="210" y1="60" x2="210" y2="94" stroke="hsl(185,100%,50%)" strokeWidth="4" strokeOpacity="0.95" filter="url(#pairExcoGlow)" />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  Enhanced Fan-Out with curves and particles                        */
/* ------------------------------------------------------------------ */
const FanOut = ({ count, delay = 0 }: { count: number; delay?: number }) => {
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const glowRefs = useRef<(SVGPathElement | null)[]>([]);
  const stemRefs = useRef<(SVGLineElement | null)[]>([]);
  const glowStemRefs = useRef<(SVGLineElement | null)[]>([]);
  const trunkRef = useRef<SVGLineElement>(null);
  const glowTrunkRef = useRef<SVGLineElement>(null);

  const w = 700;
  const h = 108;

  const getColor = (i: number) => {
    const d = divisions[i];
    if (d?.glow === "purple") return "hsl(270,80%,60%)";
    if (d?.glow === "accent") return "hsl(185,100%,50%)";
    return "hsl(160,100%,50%)";
  };

  const getPath = (i: number) => {
    const xTarget = ((i + 0.5) / count) * w;
    const cx = w / 2;
    return `M ${cx} 34 C ${cx} 52 ${(cx + xTarget) / 2} 72 ${xTarget} 86`;
  };

  useEffect(() => {
    const trunk = trunkRef.current;
    const glowTrunk = glowTrunkRef.current;
    if (trunk && glowTrunk) {
      trunk.style.strokeDasharray = "34";
      trunk.style.strokeDashoffset = "34";
      glowTrunk.style.strokeDasharray = "34";
      glowTrunk.style.strokeDashoffset = "34";

      gsap.to([trunk, glowTrunk], {
        strokeDashoffset: 0,
        duration: 0.45,
        delay,
        ease: "power2.out",
        scrollTrigger: { trigger: trunk, start: "top 85%" },
      });
    }

    pathRefs.current.forEach((el, i) => {
      const glowEl = glowRefs.current[i];
      const stem = stemRefs.current[i];
      const glowStem = glowStemRefs.current[i];
      if (!el || !glowEl || !stem || !glowStem) return;

      const len = el.getTotalLength();
      el.style.strokeDasharray = `${len}`;
      el.style.strokeDashoffset = `${len}`;
      glowEl.style.strokeDasharray = `${len}`;
      glowEl.style.strokeDashoffset = `${len}`;
      stem.style.strokeDasharray = "16";
      stem.style.strokeDashoffset = "16";
      glowStem.style.strokeDasharray = "16";
      glowStem.style.strokeDashoffset = "16";

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
      tl.to([el, glowEl], {
        strokeDashoffset: 0,
        duration: 0.75,
        delay: delay + i * 0.1,
        ease: "power2.inOut",
      });
      tl.to([stem, glowStem], {
        strokeDashoffset: 0,
        duration: 0.25,
        ease: "power1.out",
      }, "-=0.12");
    });
  }, [count, delay]);

  return (
    <svg
      className="w-full max-w-5xl mx-auto"
      style={{ height: 108 }}
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="xMidYMid meet"
      fill="none"
    >
      <defs>
        <filter id="glowFan">
          <feGaussianBlur stdDeviation="4" result="b1" />
          <feGaussianBlur stdDeviation="8" result="b2" />
          <feMerge>
            <feMergeNode in="b2" />
            <feMergeNode in="b1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <line ref={glowTrunkRef} x1={w / 2} y1={2} x2={w / 2} y2={34} stroke="hsl(185,100%,50%)" strokeWidth={8} strokeOpacity={0.2} filter="url(#glowFan)" />
      <line ref={trunkRef} x1={w / 2} y1={2} x2={w / 2} y2={34} stroke="hsl(185,100%,50%)" strokeWidth={4} strokeOpacity={0.95} filter="url(#glowFan)" />
      {Array.from({ length: count }).map((_, i) => {
        const color = getColor(i);
        const d = getPath(i);
        const xTarget = ((i + 0.5) / count) * w;
        return (
          <g key={i}>
            {/* outer glow */}
            <path
              ref={(el) => { glowRefs.current[i] = el; }}
              d={d}
              stroke={color}
              strokeWidth={8}
              strokeOpacity={0.22}
              fill="none"
              filter="url(#glowFan)"
            />
            {/* core path */}
            <path
              ref={(el) => { pathRefs.current[i] = el; }}
              d={d}
              stroke={color}
              strokeWidth={3}
              strokeOpacity={0.95}
              fill="none"
              filter="url(#glowFan)"
              strokeLinecap="round"
            />
            <line ref={(el) => { glowStemRefs.current[i] = el; }} x1={xTarget} y1={86} x2={xTarget} y2={102} stroke={color} strokeWidth={8} strokeOpacity={0.22} filter="url(#glowFan)" />
            <line ref={(el) => { stemRefs.current[i] = el; }} x1={xTarget} y1={86} x2={xTarget} y2={102} stroke={color} strokeWidth={3} strokeOpacity={0.95} strokeLinecap="round" filter="url(#glowFan)" />
          </g>
        );
      })}
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */
const OrgStructure = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".org-header", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8,
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 md:py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />

      <div className="container mx-auto relative z-10">
        <div className="org-header text-center mb-16">
          <p className="font-mono text-primary text-xs tracking-widest mb-2 opacity-70">{">"} SYSTEM STRUCTURE INITIALIZED</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground glow-text mb-3">
            Organizational <span className="text-primary">Structure</span>
          </h2>
          <p className="font-mono text-muted-foreground text-xs">NFCC CORE NODE ACTIVE &bull; ALL DIVISIONS ONLINE</p>
        </div>

        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center gap-2 mb-10 font-mono text-[11px] text-muted-foreground/60"
        >
          <span className="px-2 py-1 rounded border border-border/40 bg-card/40">DPM / BEM</span>
          <span className="text-primary/40">→</span>
          <span className="px-2 py-1 rounded border border-border/40 bg-card/40">UKM</span>
          <span className="text-primary/40">→</span>
          <span className="px-2 py-1 rounded border border-primary/30 bg-card/60 text-primary/80 glow-border">NFCC</span>
        </motion.div>

        <div className="flex flex-col items-center">
          <NodeCard node={{ id: "nfcc", label: "NFCC", glow: "primary" }} delay={0.1} />
          <NFCCToPairConnector delay={0.22} />

          <div className="flex items-center gap-4 md:gap-8">
            <NodeCard node={{ id: "lead", label: "Lead", glow: "primary" }} delay={0.35} />
            <span className="font-mono text-muted-foreground/40 text-xs">&</span>
            <NodeCard node={{ id: "vice", label: "Vice Lead", glow: "primary" }} delay={0.4} />
          </div>

          <PairToExcoConnector delay={0.42} />

          <NodeCard
            node={{ id: "exco", label: "Executive Committee", glow: "accent" }}
            delay={0.55}
          />

          <VLine delay={0.62} level={2} />

          <motion.div
            key="divisions"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full overflow-hidden flex flex-col items-center"
          >
            <FanOut count={divisions.length} delay={0.15} />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 w-full max-w-5xl">
              {divisions.map((div, i) => (
                <div key={div.id} className="flex justify-center">
                  <NodeCard node={div} delay={0.2 + i * 0.08} className="w-full max-w-[200px] text-center" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-14 font-mono text-[11px] text-muted-foreground/50 tracking-widest"
        >
          [ HIERARCHY LINKED • ALL DIVISIONS ONLINE ]
        </motion.p>
      </div>
    </section>
  );
};

export default OrgStructure;
