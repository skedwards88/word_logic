import {indexToColumn} from "./indexToColumn.js";

describe("indexToColumn", () => {
  test("returns the column index of a given index (grid size 4 square)", () => {
    const gridSize = 4;
    const indexes = Array.from(
      {length: gridSize * gridSize},
      (_, index) => index,
    );
    const expectedColumns = [0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3];
    const result = indexes.map((index) =>
      indexToColumn(index, gridSize, gridSize),
    );
    expect(result).toStrictEqual(expectedColumns);
  });

  test("returns the column index of a given index (grid size 5 square)", () => {
    const gridSize = 5;
    const indexes = Array.from(
      {length: gridSize * gridSize},
      (_, index) => index,
    );
    const expectedColumns = [
      0, 1, 2, 3, 4, 0, 1, 2, 3, 4, 0, 1, 2, 3, 4, 0, 1, 2, 3, 4, 0, 1, 2, 3, 4,
    ];
    const result = indexes.map((index) =>
      indexToColumn(index, gridSize, gridSize),
    );
    expect(result).toStrictEqual(expectedColumns);
  });

  test("returns the column index of a given index (grid size 4x5)", () => {
    const numColumns = 4;
    const numRows = 5;
    const indexes = Array.from(
      {length: numColumns * numRows},
      (_, index) => index,
    );
    const expectedColumns = [
      0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3,
    ];
    const result = indexes.map((index) =>
      indexToColumn(index, numColumns, numRows),
    );
    expect(result).toStrictEqual(expectedColumns);
  });

  test("returns the column index of a given index (grid size 5x4)", () => {
    const numColumns = 5;
    const numRows = 4;
    const indexes = Array.from(
      {length: numColumns * numRows},
      (_, index) => index,
    );
    const expectedColumns = [
      0, 1, 2, 3, 4, 0, 1, 2, 3, 4, 0, 1, 2, 3, 4, 0, 1, 2, 3, 4,
    ];
    const result = indexes.map((index) =>
      indexToColumn(index, numColumns, numRows),
    );
    expect(result).toStrictEqual(expectedColumns);
  });

  test("returns the column index of a given index (grid size 1 square)", () => {
    const index = 0;
    const gridSize = 1;
    const expectedColumn = 0;
    const result = indexToColumn(index, gridSize, gridSize);
    expect(result).toStrictEqual(expectedColumn);
  });

  test("errors if index exceeds gridSize (square)", () => {
    const index = 4;
    const gridSize = 2;
    expect(() => indexToColumn(index, gridSize, gridSize)).toThrow(
      "Index is not within grid size",
    );
  });

  test("errors if index exceeds gridSize (rectangle 1)", () => {
    const index = 8;
    expect(() => indexToColumn(index, 2, 4)).toThrow(
      "Index is not within grid size",
    );
  });

  test("errors if index exceeds gridSize (rectangle 2)", () => {
    const index = 8;
    expect(() => indexToColumn(index, 4, 2)).toThrow(
      "Index is not within grid size",
    );
  });

  test("errors if index is negative", () => {
    const index = -1;
    const gridSize = 2;
    expect(() => indexToColumn(index, gridSize, gridSize)).toThrow(
      "Index is not within grid size",
    );
  });

  test("errors if gridSize is 0", () => {
    const index = 0;
    const gridSize = 0;
    expect(() => indexToColumn(index, gridSize, gridSize)).toThrow(
      "Index is not within grid size",
    );
  });
});
