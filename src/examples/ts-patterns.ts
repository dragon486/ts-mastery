// ======================================================
// TypeScript Practice Patterns
// Purpose: Learn advanced TS used in real projects
// ======================================================

// ------------------------------------------------------
// 1) Union type
// A variable can be ONE of these exact values
// ------------------------------------------------------
export type Status = "idle" | "loading" | "success" | "error";

// ------------------------------------------------------
// 2) Discriminated union
// Common in API responses
// ------------------------------------------------------
export type ApiResult =
  | { ok: true; data: string }
  | { ok: false; error: string };

export function handleResult(r: ApiResult) {
  if (r.ok) {
    return r.data.toUpperCase();
  }
  return `ERR: ${r.error}`;
}

// ------------------------------------------------------
// 3) Generic function
// Works with ANY type safely
// ------------------------------------------------------
export function identity<T>(value: T): T {
  return value;
}

// ------------------------------------------------------
// 4) Generic constraint
// T must contain an id: string
// ------------------------------------------------------
export function getId<T extends { id: string }>(obj: T): string {
  return obj.id;
}

// ------------------------------------------------------
// 5) Mapped type
// Makes all properties readonly
// ------------------------------------------------------
export type ReadonlyAll<T> = {
  readonly [K in keyof T]: T[K];
};

// ------------------------------------------------------
// 6) Conditional type
// If T is string → true else false
// ------------------------------------------------------
export type IsString<T> = T extends string ? true : false;

// ------------------------------------------------------
// 7) Utility type (Pick)
// Select only some fields from a type
// ------------------------------------------------------
export type User = {
  id: string;
  name: string;
  age?: number;
};

export type UserPreview = Pick<User, "id" | "name">;

// ------------------------------------------------------
// 8) Narrowing with typeof
// TypeScript becomes smart based on checks
// ------------------------------------------------------
export function printValue(x: string | number) {
  if (typeof x === "string") {
    return x.toLowerCase();
  }
  return x.toFixed(2);
}

// ------------------------------------------------------
// 9) Function overload
// Same function, different input types
// ------------------------------------------------------
export function toArray(x: string): string[];
export function toArray(x: number): number[];
export function toArray(x: string | number) {
  return [x];
}

// ------------------------------------------------------
// 10) Exhaustiveness check (VERY important pattern)
// Ensures all Status cases are handled
// ------------------------------------------------------
export function assertNever(x: never): never {
  throw new Error(`Unexpected value: ${String(x)}`);
}

export function statusMessage(s: Status) {
  switch (s) {
    case "idle":
      return "Idle";
    case "loading":
      return "Loading...";
    case "success":
      return "Done!";
    case "error":
      return "Something went wrong";
    default:
      return assertNever(s);
  }
}