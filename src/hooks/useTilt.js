import { useEffect, useRef } from "react";

export function useTilt(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Detect touch device - don't tilt on touch
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const maxTilt = options.max ?? 5; // max tilt in degrees
    const scale = options.scale ?? 1.01;
    const speed = options.speed ?? 400; // transition speed in ms

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      // Calculate mouse position relative to center of element
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Calculate rotation
      const rotateX = -(y / (rect.height / 2)) * maxTilt;
      const rotateY = (x / (rect.width / 2)) * maxTilt;

      el.style.transform = `perspective(1000px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleMouseLeave = () => {
      el.style.transform = `perspective(1000px) scale(1) rotateX(0deg) rotateY(0deg)`;
    };

    const handleMouseEnter = () => {
      el.style.transition = `transform ${speed}ms cubic-bezier(0.03, 0.98, 0.52, 0.99)`;
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    el.addEventListener("mouseenter", handleMouseEnter);

    // Reset transition so it doesn't lag while moving
    let timeout;
    const clearTransition = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        if (el) el.style.transition = "";
      }, speed);
    };
    el.addEventListener("mouseenter", clearTransition);

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
      el.removeEventListener("mouseenter", handleMouseEnter);
      el.removeEventListener("mouseenter", clearTransition);
      clearTimeout(timeout);
    };
  }, [options.max, options.scale, options.speed]);

  return ref;
}
