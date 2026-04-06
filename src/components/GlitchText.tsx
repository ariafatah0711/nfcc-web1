import { useEffect, useRef, useState, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

const GlitchText = ({ children, className = "" }: Props) => {
  const [glitching, setGlitching] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    // Trigger glitch periodically
    intervalRef.current = setInterval(() => {
      setGlitching(true);
      setTimeout(() => setGlitching(false), 200);
    }, 4000);

    // Initial glitch
    setTimeout(() => {
      setGlitching(true);
      setTimeout(() => setGlitching(false), 300);
    }, 800);

    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <span
      className={`relative inline-block ${className}`}
      data-text={typeof children === "string" ? children : ""}
    >
      {glitching && (
        <>
          <span
            className="absolute inset-0 text-primary/80"
            style={{
              clipPath: "polygon(0 0, 100% 0, 100% 45%, 0 45%)",
              transform: "translate(-3px, -1px)",
              animation: "glitch 0.15s infinite",
            }}
            aria-hidden
          >
            {children}
          </span>
          <span
            className="absolute inset-0 text-accent/80"
            style={{
              clipPath: "polygon(0 55%, 100% 55%, 100% 100%, 0 100%)",
              transform: "translate(3px, 1px)",
              animation: "glitch 0.15s infinite reverse",
            }}
            aria-hidden
          >
            {children}
          </span>
        </>
      )}
      <span className={glitching ? "opacity-90" : ""}>{children}</span>
    </span>
  );
};

export default GlitchText;
