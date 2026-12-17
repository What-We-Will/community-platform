import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";
import { fitWidthScale } from "./pdf-viewer";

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

describe("pdf.js worker", () => {
  it("matches the installed pdfjs-dist version", () => {
    const version = require("pdfjs-dist/package.json").version as string;
    const worker = readFileSync("public/pdf.worker.min.mjs", "utf8");
    expect(worker).toContain(version);
  });
});
