import { render, screen, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom";
import { test, expect, afterEach } from "vitest";
import App from "./App";

afterEach(() => {
  cleanup();
});

test("checks h1 tag is present", () => {
  render(<App />);

  const heading = screen.getByRole("heading", {
    level: 1,
  });

  expect(heading).toBeInTheDocument();
});

test("checks heading text", () => {
  render(<App />);

  expect(
    screen.getByText(/Coding step by step/i)
  ).toBeInTheDocument();
});