export function multiply(a: number, b: number): number {
  return a * b;
}

export function multiplyArray(values: number[]): number {
  return values.reduce((product, value) => product * value, 1);
}
