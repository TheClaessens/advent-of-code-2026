import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { part1, part2 } from "./index.ts";
import { lines } from "../../utils/index.ts";


const example = readFileSync(new URL("./example.txt", import.meta.url), "utf8").trimEnd();
const input = readFileSync(new URL("./input.txt", import.meta.url), "utf8").trimEnd();
describe("day 01", () => {
  it("part 1 example", () => {
    expect(part1(example)).toBe(186276);
  });
  
  it("part 1 solution", () => {
    expect(part1(input)).toBe(114404778)
  })

  it.todo("part 2 example", () => {
    expect(part2(example)).toBe(193050);
  });
});
