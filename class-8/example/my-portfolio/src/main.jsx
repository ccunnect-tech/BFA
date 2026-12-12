// React topic: How React starts.
// index.html has one empty <div id="root">. This file fills it with our App.
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider } from "./theme/ThemeContext";
// React topic: Styling. Importing a CSS file applies it to the whole page.
import "./styles.css";

// This function starts the React application in the browser.
function startWebsite() {
  // Plain JavaScript finds the empty div...
  const rootElement = document.getElementById("root");

  // ...and React draws the whole app inside it.
  // StrictMode runs extra checks while we develop (it does nothing in the final build).
  // ThemeProvider shares the light/dark theme with every component inside it.
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </React.StrictMode>,
  );
}

startWebsite();
