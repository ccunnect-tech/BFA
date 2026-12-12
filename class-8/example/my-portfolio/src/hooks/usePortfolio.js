import { useEffect, useState } from "react";

// React topic: Custom hook + fetching data with useEffect.
// This hook downloads ALL the website content from public/data/portfolio.json.
// After deploy, the same file is live at https://your-app.vercel.app/data/portfolio.json.
// It returns three things: the data, whether it is still loading, and an error message.
export function usePortfolio() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // The empty list [] means: load once, when the app first appears.
  useEffect(() => {
    // If the component goes away before the answer arrives, we ignore the answer.
    let ignore = false;

    // This function downloads the JSON file and saves it in state.
    async function loadPortfolio() {
      try {
        // The leading "/" is important: it means "from the root of the website".
        const response = await fetch("/data/portfolio.json");
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        const json = await response.json();
        if (!ignore) setData(json);
      } catch {
        if (!ignore) setError("The portfolio could not be loaded. Please try again later.");
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    loadPortfolio();
    // Cleanup.
    return () => {
      ignore = true;
    };
  }, []);

  return { data, isLoading, error };
}
