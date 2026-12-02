import { assert, lines } from "../../utils/index.ts";

const deriveArrayFromInput = (rows: Array<string>, desc?: boolean) => {
  const map = new Map<string, number>()
  rows.forEach((row) => {
    assert(row);
    let count = map.get(row);
    map.set(row, count ? count + 1 : 1)
  })

  return Array.from(map).toSorted((a, b) => desc ? b[1] - a[1] : a[1] - b[1])
}

const deriveDigitsAndMultiply = (sorted: Array<[string, number]>) => {
  const digits = [];
  for (let x = 0; x < 3; x++) {
    digits.push(parseInt(sorted[x]?.[0] ?? '1'))
  }
  return digits.reduce((result, digit) => result *= digit, 1);
}

export function part1(input: string) {
  const rows = lines(input);
  
  return deriveDigitsAndMultiply(deriveArrayFromInput(rows, true))
}

export function part2(input: string) {
  const rows = lines(input);

  return deriveDigitsAndMultiply(deriveArrayFromInput(rows, false))
}
