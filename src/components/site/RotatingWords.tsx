import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function RotatingWords({ words, className, interval = 2000 }: { words: string[]; className?: string; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className={cn("relative inline-flex overflow-hidden align-bottom", className)} aria-live="polite">
      <span key={i} className="inline-block animate-word-in">
        {words[i]}
      </span>
    </span>
  );
}
