// Gets the row index of an index in a flat array assuming the array represents a grid of the specified number of columns
export function indexToRow(
  index: number,
  numColumns: number,
  numRows: number,
): number {
  // error if index exceeds the grid size
  if (index >= numColumns * numRows || index < 0) {
    throw new Error("Index is not within grid size");
  }

  return Math.floor(index / numColumns);
}
