export function padArray<T>({
  inputArray,
  desiredSize,
  generateFillValue,
  padFrom,
}: {
  inputArray: readonly T[];
  desiredSize: number;
  generateFillValue: () => T;
  padFrom: "start" | "end";
}): T[] {
  if (inputArray.length > desiredSize) {
    throw new Error(
      `Input array length (${String(inputArray.length)}) exceeds target length (${String(desiredSize)})`,
    );
  }

  const padding = Array.from({length: desiredSize - inputArray.length}, () =>
    generateFillValue(),
  );

  return padFrom === "start"
    ? [...padding, ...inputArray]
    : [...inputArray, ...padding];
}
