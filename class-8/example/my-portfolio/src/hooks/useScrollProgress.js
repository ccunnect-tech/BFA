import { useEffect, useState } from "react";

// React topic: Custom hook.
// This hook tells a component how far down the page the visitor has scrolled, from 0 to 100.
export function useScrollProgress() {
  const [percent, setPercent] = useState(0);

  // React topic: useEffect with cleanup.
  // The empty list [] means: run once, when the component first appears.
  useEffect(() => {
    // This function works out the scrolled percent and saves it in state.
    function handleScroll() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setPercent(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    // The cleanup: React calls this when the component goes away,
    // so we never leave an old listener running.
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return percent;
}
