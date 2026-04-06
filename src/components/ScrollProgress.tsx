import { useEffect, useState } from "react";

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[2px]">
      <div
        className="h-full bg-primary transition-[width] duration-100"
        style={{
          width: `${progress}%`,
          boxShadow: "0 0 10px hsl(160 100% 50% / 0.6), 0 0 30px hsl(160 100% 50% / 0.3)",
        }}
      />
    </div>
  );
};

export default ScrollProgress;
