// multiAdder.ts

export default function multiAdder(...num: number[]) {
  return num.reduce((prv, current) => prv + current, 0);
}

export const one = 1;
