import { describe, it, expect, beforeAll } from "vitest";
import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

beforeAll(() => {
  execSync("npm run build", { stdio: "pipe" });
}, 180_000);

const read = (p: string) => readFileSync(p, "utf8");

describe("built site", () => {
  it("creates the main pages", () => {
    for (const p of [
      "dist/index.html",
      "dist/projects/index.html",
      "dist/library/index.html",
      "dist/archive/index.html",
      "dist/about/index.html",
    ]) {
      expect(existsSync(p), p).toBe(true);
    }
  });

  it("shows the goal on the example project page", () => {
    const html = read("dist/projects/example-motor-driver/index.html");
    expect(html).toContain("small H-bridge motor driver");
  });

  it("lists the library note under its topic", () => {
    const html = read("dist/library/index.html");
    expect(html).toContain("Electronics");
    expect(html).toContain("How transistors work");
  });
});