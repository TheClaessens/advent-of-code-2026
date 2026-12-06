import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { part1, part2 } from "./index.ts";

const example1 = readFileSync(
  new URL("./examples/1.txt", import.meta.url),
  "utf8",
).trimEnd();
const example2 = readFileSync(
  new URL("./examples/2.txt", import.meta.url),
  "utf8",
).trimEnd();
const example3 = readFileSync(
  new URL("./examples/3.txt", import.meta.url),
  "utf8",
).trimEnd();
const example4 = readFileSync(
  new URL("./examples/4.txt", import.meta.url),
  "utf8",
).trimEnd();

const example5 = readFileSync(
  new URL("./examples/5.txt", import.meta.url),
  "utf8",
).trimEnd();
const example6 = readFileSync(
  new URL("./examples/6.txt", import.meta.url),
  "utf8",
).trimEnd();
const example7 = readFileSync(
  new URL("./examples/7.txt", import.meta.url),
  "utf8",
).trimEnd();
const example8 = readFileSync(
  new URL("./examples/8.txt", import.meta.url),
  "utf8",
).trimEnd();

const example9 = readFileSync(
  new URL("./examples/9.txt", import.meta.url),
  "utf8",
).trimEnd();
const example10 = readFileSync(
  new URL("./examples/10.txt", import.meta.url),
  "utf8",
).trimEnd();

const example2_1 = readFileSync(
  new URL("./examples/2_1.txt", import.meta.url),
  "utf8",
).trimEnd();

describe.only("day 03", () => {
  it("part 1 example 1", () => {
    expect(part1(example1)).toBe(1);
  });
  it("part 1 example 2", () => {
    expect(part1(example2)).toBe(1);
  });
  it("part 1 example 3", () => {
    expect(part1(example3)).toBe(1);
  });
  it.only("part 1 example 4", () => {
    expect(part1(example4)).toBe(1);
  });

  it("part 1 example 5", () => {
    expect(part1(example5)).toBe(2);
  });
  it("part 1 example 6", () => {
    expect(part1(example6)).toBe(2);
  });
  it("part 1 example 7", () => {
    expect(part1(example7)).toBe(2);
  });
  it("part 1 example 8", () => {
    expect(part1(example8)).toBe(2);
  });

  it("part 1 example 9", () => {
    expect(part1(example9)).toBe(5);
  });

  it("part 1 example 10", () => {
    expect(part1(example10)).toBe(30);
  });

  it.only("part 2 example 1", () => {
    expect(part2(example2_1)).toBe(1);
  });
});
