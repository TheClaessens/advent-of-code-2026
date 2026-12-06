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
  const rows = lines(input);

  // convert the rows to a 'grid'
  const grid: Grid = convertToGrid(rows);

  const squares = new Set<string>();

  grid.cells
    .filter((c) => c.isTree)
    .forEach((cell) => {
      //get the dx and dy for each cell in the grid
      const deltas = grid.cells
        .filter((c) => c.isTree && c.coords !== cell.coords)
        .map((c) => {
          const distance = grid.calculateDistanceBetweenCells(cell, c);
          return {
            dx: distance.distanceX,
            dy: distance.distanceY,
          };
        });

      //for each delta, map the square
      deltas.forEach(
        (delta) => {
          //find the first cell at +x+y
          const cell1 = grid.getCell({
            x: cell.coords.x + delta.dx,
            y: cell.coords.y + delta.dy,
          });
          if (!cell1 || !cell1.isTree) return;
          //find the next cell, from that cell, at -x+y
          const cell2 = grid.getCell({
            x: cell1.coords.x - delta.dy,
            y: cell1.coords.y + delta.dx,
          });
          if (!cell2 || !cell2.isTree) return;
          //find the next cell, from that cell, at -x-y
          const cell3 = grid.getCell({
            x: cell2.coords.x - delta.dx,
            y: cell2.coords.y - delta.dy,
          });
          if (!cell3 || !cell3.isTree) return;

          const key = [cell, cell1, cell2, cell3]
            .map((c) => `${c.coords.x},${c.coords.y}`)
            .sort()
            .join("-");
          console.log({ key });
          squares.add(key);
        },
        //if here, it's a square
      );
    });

  return squares.size;
}
