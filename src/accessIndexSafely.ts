export function accessIndexSafely<T>(items: T[], index: number): T {
  const item = items.at(index);

  if (item === undefined) {
    throw new Error("index out of range");
  }

  return item;
}
