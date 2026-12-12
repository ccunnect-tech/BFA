import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// This function clears the rendered test DOM after every test.
afterEach(() => {
  cleanup();
});
