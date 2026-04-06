import { useEffect, useRef, useState } from "react";

const ScanLine = () => {
  const [pos, setPos] = useState(0);
  const animRef = useRef<number>();

  useEffect(() => {
    let start: number | null = null;
    const duration = 6000;

    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = ((timestamp - start) % duration) / duration;
      setPos(progress * 100);
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[2] overflow-hidden">
      <div
        className="absolute left-0 right-0 h-[2px]"
        style={{
          top: `${pos}%`,
          background: "linear-gradient(90deg, transparent 0%, hsl(160 100% 50% / 0.15) 50%, transparent 100%)",
          boxShadow: "0 0 20px hsl(160 100% 50% / 0.1)",
        }}
      />
    </div>
  );
};

export default ScanLine;
