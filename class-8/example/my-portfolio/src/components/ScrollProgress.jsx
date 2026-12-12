import { useScrollProgress } from "../hooks/useScrollProgress";

// This component draws a thin bar at the top that grows as you scroll.
// React topic: Custom hook. All the scroll logic is hidden in useScrollProgress().
export function ScrollProgress() {
  const percent = useScrollProgress();

  return (
    <div className="scroll-progress" aria-hidden="true">
      {/* React topic: Inline style. style takes a JavaScript object, with camelCase names. */}
      <div className="scroll-progress-bar" style={{ width: `${percent}%` }} />
    </div>
  );
}
