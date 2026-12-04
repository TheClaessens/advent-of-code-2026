import { lines } from "../../utils/index.ts";

interface Coords {
  x: number;
  y: number;
}

interface Position {
  tree: boolean;
  coords: Coords;
}

type Grid = Array<Array<Position>>

const findTreesAlongXAxis = ({coords, grid}: { coords: Coords, grid: Grid}) => {
  // Find each cell that is a tree
  // on the same row
  // that comes further along the X axis

  return grid[coords.y]?.filter(cell => cell.tree && cell.coords.x > coords.x)
}

export function part1(input: string) {
  const rows = lines(input);

  // convert the rows to a 'grid'
  const grid: Grid = rows
    .map((row, y) => row.split('')
      .map((char, x) => ({
        tree: char === '#',
        coords: {
          x, y
        }
      }))
    );

  let number = 0;

  // loop through each row of the grid
  grid.forEach((row, y) => {
    // for each tree in a row, find other trees along the X axis
    row.forEach((cell, x) => {
      if (!cell.tree) return;
      const foundTrees = findTreesAlongXAxis({coords: {x, y}, grid})
      if (foundTrees && foundTrees.length > 0) {
        // for each tree along the X axis, find matching trees in the same column
        // at an equal distance between the current cell and the tree along the X axis
        foundTrees.forEach(tree => {
          const distance = tree.coords.x - cell.coords.x
          const targetY = cell.coords.y + distance;



          const found1 = grid[targetY]?.filter(_cell => _cell.tree).find(_cell => _cell.coords.x === cell.coords.x)
          const found2 = grid[targetY]?.filter(_cell => _cell.tree).find(_cell => _cell.coords.x === tree.coords.x)

          // If both the current cell and the tree along the X axis have found their
          // pair in the same column at an equal distance
          // we can infer that they form a square
          if (found1 && found2) {
            number += 1;
          }
        })
      }
    })
  })

  return number;
}

export function part2(input: string) {
  return undefined;
}
