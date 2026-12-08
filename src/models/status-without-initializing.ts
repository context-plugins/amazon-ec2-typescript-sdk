import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of all instances listed. */
export const StatusWithoutInitializing = {
  Ok: "ok",
  Impaired: "impaired",
} as const;
export type StatusWithoutInitializing =
  | (typeof StatusWithoutInitializing)[keyof typeof StatusWithoutInitializing]
  | (string & {});

export const statusWithoutInitializingSchema: EnumSchema<StatusWithoutInitializing> =
  s.enumOf<StatusWithoutInitializing>(StatusWithoutInitializing);
