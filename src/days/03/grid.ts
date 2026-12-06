export type Coords = {
  x: number;
  y: number;
};

export type Cell = {
  isTree: boolean;
  coords: Coords;
};
export class Grid {
  public cells: Array<Cell>;
  public rowCount;
  public colCount;

  constructor(_cells: Array<Cell>) {
    this.cells = _cells;

    const boundaries = this.calculateBoundaries();
    this.rowCount = boundaries.maxY + 1;
    this.colCount = boundaries.maxX + 1;
  }

  public getColumn(x: number) {
    return this.cells.filter((c) => c.coords.x === x);
  }

  public getRow(y: number) {
    return this.cells.filter((c) => c.coords.y === y);
  }

  public getCell(coords: Coords) {
    return this.cells.find(
      (c) => c.coords.x === coords.x && c.coords.y === coords.y,
    );
  }

  public calculateDistanceBetweenCells(cell1: Cell, cell2: Cell) {
    const distanceX =
      cell1.coords.x > cell2.coords.x
        ? cell1.coords.x - cell2.coords.x
        : cell2.coords.x - cell1.coords.x;
    const distanceY =
      cell1.coords.y > cell2.coords.y
        ? cell1.coords.y - cell2.coords.y
        : cell2.coords.y - cell1.coords.y;
    return { distanceX, distanceY };
  }

  private calculateBoundaries() {
    return this.cells.reduce(
      (max, curr) => {
        return {
          maxX: max.maxX < curr.coords.x ? curr.coords.x : max.maxX,
          maxY: max.maxY < curr.coords.y ? curr.coords.y : max.maxY,
        };
      },
      { maxX: 0, maxY: 0 },
    );
  }
}
