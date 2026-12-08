import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether there are findings. */
export const FindingsFound = {
  True: "true",
  False: "false",
  Unknown: "unknown",
} as const;
export type FindingsFound = (typeof FindingsFound)[keyof typeof FindingsFound] | (string & {});

export const findingsFoundSchema: EnumSchema<FindingsFound> = s.enumOf<FindingsFound>(FindingsFound);
