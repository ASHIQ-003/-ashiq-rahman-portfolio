import { useMousePosition } from "../hooks/useMousePosition";

export default function MouseGlow() {
  const { x, y } = useMousePosition();

  // If x and y are 0, likely hasn't moved yet, hide it to prevent jump
  if (x === 0 && y === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-300"
      style={{
        background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(20, 184, 166, 0.04), transparent 40%)`,
      }}
      aria-hidden
    />
  );
}
