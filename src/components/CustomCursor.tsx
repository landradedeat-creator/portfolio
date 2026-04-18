import { useEffect, useRef, useState } from "react";

const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  // Lazy init: computed synchronously on first render so refs are valid when useEffect runs
  const [isTouch] = useState(() => window.matchMedia("(hover: none)").matches);

  useEffect(() => {
    if (isTouch) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let animId: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.1;
      ringY += (mouseY - ringY) * 0.1;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      animId = requestAnimationFrame(animate);
    };

    const onEnter = () => ring.classList.add("cursor-ring--active");
    const onLeave = () => ring.classList.remove("cursor-ring--active");
    const onMouseEnterDoc = () => dot.classList.add("cursor-dot--visible");
    const onMouseLeaveDoc = () => dot.classList.remove("cursor-dot--visible");

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseenter", onMouseEnterDoc);
    document.addEventListener("mouseleave", onMouseLeaveDoc);
    animId = requestAnimationFrame(animate);

    const updateInteractives = () => {
      document.querySelectorAll("a, button, [role='button'], label").forEach((el) => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    };
    updateInteractives();

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseenter", onMouseEnterDoc);
      document.removeEventListener("mouseleave", onMouseLeaveDoc);
      cancelAnimationFrame(animId);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
};

export default CustomCursor;
