import { useEffect, useState } from "react";

interface Props {
  text: string;
  delay?: number;
  speed?: number;
  className?: string;
}

const TypingText = ({ text, delay = 0, speed = 40, className = "" }: Props) => {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    if (displayed.length >= text.length) return;

    const timeout = setTimeout(() => {
      setDisplayed(text.slice(0, displayed.length + 1));
    }, speed);

    return () => clearTimeout(timeout);
  }, [started, displayed, text, speed]);

  return (
    <span className={className}>
      {displayed}
      {started && displayed.length < text.length && (
        <span className="inline-block w-2 h-[1.1em] bg-primary/80 ml-0.5 animate-pulse align-middle" />
      )}
    </span>
  );
};

export default TypingText;
