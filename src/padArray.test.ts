import {padArray} from "./padArray.js";

describe("padArray", () => {
  test("padded values are added left to right (pad end)", () => {
    let next = 0;

    const result = padArray({
      inputArray: [5],
      desiredSize: 4,
      generateFillValue: () => ++next,
      padFrom: "end",
    });

    expect(result).toEqual([5, 1, 2, 3]);
  });

  test("padded values are added left to right (pad start)", () => {
    let next = 0;

    const result = padArray({
      inputArray: [5],
      desiredSize: 4,
      generateFillValue: () => ++next,
      padFrom: "start",
    });

    expect(result).toEqual([1, 2, 3, 5]);
  });

  test("errors when the input exceeds the padded length, and doesn't call the fill function", () => {
    const generateFillValue = jest.fn(() => 0);

    expect(() =>
      padArray({
        inputArray: [1, 2, 3],
        desiredSize: 2,
        generateFillValue,
        padFrom: "end",
      }),
    ).toThrow("Input array length (3) exceeds target length (2)");

    expect(generateFillValue).not.toHaveBeenCalled();
  });

  test.each([[[]], [[1, 2]]])(
    "does not create values when input array is already full (%j)",
    (inputArray: number[]) => {
      const generateFillValue = jest.fn(() => 0);

      const result = padArray({
        inputArray,
        desiredSize: inputArray.length,
        generateFillValue,
        padFrom: "end",
      });

      expect(result).toEqual(inputArray);
      expect(result).not.toBe(inputArray);
      expect(generateFillValue).not.toHaveBeenCalled();
    },
  );

  test("calls generateFillValue once per added element", () => {
    const generateFillValue = jest.fn(() => 0);

    padArray({
      inputArray: [],
      desiredSize: 3,
      generateFillValue,
      padFrom: "end",
    });

    expect(generateFillValue).toHaveBeenCalledTimes(3);
  });

  test("works on an empty array", () => {
    const result = padArray({
      inputArray: [],
      desiredSize: 2,
      generateFillValue: () => null,
      padFrom: "start",
    });

    expect(result).toEqual([null, null]);
  });
});
