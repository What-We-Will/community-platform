import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";
import { fitPageScale, fitWidthScale } from "./pdf-viewer";

const require = createRequire(import.meta.url);

describe("fitWidthScale", () => {
  it("scales a page down to the container width", () => {
    expect(fitWidthScale(1200, 390)).toBeCloseTo(0.325);
  });

  it("leaves a page alone when it is already the container width", () => {
    expect(fitWidthScale(390, 390)).toBe(1);
  });

  it("does not divide by an empty measurement", () => {
    expect(fitWidthScale(0, 390)).toBe(1);
    expect(fitWidthScale(800, 0)).toBe(1);
  });
});

describe("fitPageScale", () => {
  it("shrinks a tall page so the whole page fits the height", () => {
    expect(fitPageScale(600, 800, 600, 400)).toBeCloseTo(0.5);
  });

  it("still fits the width when that is the tighter limit", () => {
    expect(fitPageScale(600, 800, 300, 2000)).toBeCloseTo(0.5);
  });

  it("falls back to the width when the height is unknown", () => {
    expect(fitPageScale(600, 800, 300, 0)).toBeCloseTo(0.5);
  });
});

describe("pdf.js worker", () => {
  it("matches the installed pdfjs-dist version", () => {
    const version = require("pdfjs-dist/package.json").version as string;
    const worker = readFileSync("public/pdf.worker.min.mjs", "utf8");
    expect(worker).toContain(version);
  });
});
