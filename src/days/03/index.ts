import { lines } from "../../utils/index.ts";
import { Cell, Coords, Grid } from "./grid.ts";

const convertToGrid = (rows: string[]): Grid => {
  const cells: Array<Cell> = rows.flatMap((row, y) =>
    row.split("").flatMap((char, x) => ({
      isTree: char === "#",
      coords: {
        x,
        y,
      },
    })),
  );
  return new Grid(cells);
};

const findTargetTrees = (grid: Grid, origin: Coords) => {
  return grid
    .getRow(origin.y)
    .filter((cell) => cell.isTree && cell.coords.x > origin.x);
};

export function part1(input: string) {
  const rows = lines(input);

  // convert the rows to a 'grid'
  const grid: Grid = convertToGrid(rows);

  let number = 0;

  for (let row = 0; row < grid.rowCount; row++) {
    grid.getRow(row).forEach((cell) => {
      if (!cell.isTree) return;

      const foundTrees = findTargetTrees(grid, { x: cell.coords.x, y: row });

      if (foundTrees.length === 0) return;

      foundTrees.forEach((tree) => {
        const { distanceX, distanceY } = grid.calculateDistanceBetweenCells(
          cell,
          tree,
        );

        const targetY = cell.coords.y + distanceX;

        const found1 = grid.getCell({ x: cell.coords.x, y: targetY });
        const found2 = grid.getCell({ x: tree.coords.x, y: targetY });

        if (found1?.isTree && found2?.isTree) {
          number += 1;
        }
      });
    });
  }

  return number;
}

export function part2(input: string) {
  return undefined;
}
