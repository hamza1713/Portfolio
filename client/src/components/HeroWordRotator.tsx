import { useEffect, useState } from "react";

export function HeroWordRotator({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [fadeState, setFadeState] = useState<"in" | "out">("in");

  useEffect(() => {
    if (typeof window === "undefined" || words.length <= 1) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    let timeoutId: number | undefined;
    const intervalId = window.setInterval(() => {
      setFadeState("out");
      timeoutId = window.setTimeout(() => {
        setIndex(prev => (prev + 1) % words.length);
        setFadeState("in");
      }, 260);
    }, 3000);

    return () => {
      window.clearInterval(intervalId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [words.length]);

  return (
    <span className="relative inline-block align-baseline whitespace-nowrap">
      <span
        className={`inline-block font-semibold tracking-tight text-[#64D8C3] transition-[opacity,transform] duration-250 ${
          fadeState === "in"
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-1.5"
        }`}
      >
        {words[index]}
      </span>
    </span>
  );
}
