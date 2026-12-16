import { useState, useEffect } from "react";

const prefereMenosMovimento = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useTypewriter(text: string, speed = 45, startDelay = 500) {
  const [displayed, setDisplayed] = useState(() => (prefereMenosMovimento() ? text : ""));
  const [isDone, setIsDone] = useState(() => prefereMenosMovimento());

  useEffect(() => {
    if (prefereMenosMovimento()) {
      setDisplayed(text);
      setIsDone(true);
      return;
    }

    setDisplayed("");
    setIsDone(false);
    let interval: ReturnType<typeof setInterval> | undefined;

    const delayTimer = setTimeout(() => {
      let i = 0;
      interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          setIsDone(true);
          clearInterval(interval);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(delayTimer);
      if (interval) clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  return { displayed, isDone };
}
