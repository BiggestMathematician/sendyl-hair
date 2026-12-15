// Impose à une traduction la même structure que le dictionnaire français
export type Shape<T> = T extends string
  ? string
  : T extends (...args: infer A) => string
    ? (...args: A) => string
    : T extends readonly (infer U)[]
      ? Shape<U>[]
      : { [K in keyof T]: Shape<T[K]> };
