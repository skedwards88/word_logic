import {indexToRow} from "./indexToRow.js";

describe("indexToRow", () => {
  test("returns the row index of a given index (grid size 4 square)", () => {
    const gridSize = 4;
    const indexes = Array.from(
      {length: gridSize * gridSize},
      (_, index) => index,
    );
    const expectedRows = [0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3];
    const result = indexes.map((index) =>
      indexToRow(index, gridSize, gridSize),
    );
    expect(result).toStrictEqual(expectedRows);
  });

  test("returns the row index of a given index (grid size 5 square)", () => {
    const gridSize = 5;
    const indexes = Array.from(
      {length: gridSize * gridSize},
      (_, index) => index,
    );
    const expectedRows = [
      0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4,
    ];
    const result = indexes.map((index) =>
      indexToRow(index, gridSize, gridSize),
    );
    expect(result).toStrictEqual(expectedRows);
  });

  test("returns the row index of a given index (grid size 4x5)", () => {
    const numColumns = 4;
    const numRows = 5;
    const indexes = Array.from(
      {length: numColumns * numRows},
      (_, index) => index,
    );
    const expectedRows = [
      0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4,
    ];

    const result = indexes.map((index) =>
      indexToRow(index, numColumns, numRows),
    );
    expect(result).toStrictEqual(expectedRows);
  });

  test("returns the row index of a given index (grid size 5x4)", () => {
    const numColumns = 5;
    const numRows = 4;
    const indexes = Array.from(
      {length: numColumns * numRows},
      (_, index) => index,
    );
    const expectedRows = [
      0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3,
    ];
    const result = indexes.map((index) =>
      indexToRow(index, numColumns, numRows),
    );
    expect(result).toStrictEqual(expectedRows);
  });

  test("returns the row index of a given index (grid size 1 square)", () => {
    const index = 0;
    const gridSize = 1;
    const expectedRow = 0;
    const result = indexToRow(index, gridSize, gridSize);
    expect(result).toStrictEqual(expectedRow);
  });

  test("errors if index exceeds gridSize (square)", () => {
    const index = 4;
    const gridSize = 2;
    expect(() => indexToRow(index, gridSize, gridSize)).toThrow(
      "Index is not within grid size",
    );
  });

  test("errors if index exceeds gridSize (rectangle 1)", () => {
    const index = 8;
    expect(() => indexToRow(index, 2, 4)).toThrow(
      "Index is not within grid size",
    );
  });

  test("errors if index exceeds gridSize (rectangle 2)", () => {
    const index = 8;
    expect(() => indexToRow(index, 4, 2)).toThrow(
      "Index is not within grid size",
    );
  });

  test("errors if index is negative", () => {
    const index = -1;
    const gridSize = 2;
    expect(() => indexToRow(index, gridSize, gridSize)).toThrow(
      "Index is not within grid size",
    );
  });

  test("errors if gridSize is 0", () => {
    const index = 0;
    const gridSize = 0;
    expect(() => indexToRow(index, gridSize, gridSize)).toThrow(
      "Index is not within grid size",
    );
  });
});
