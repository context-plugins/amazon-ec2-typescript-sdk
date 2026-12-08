import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of instance status. */
export const NameInstanceStatusDetails = {
  Reachability: "reachability",
} as const;
export type NameInstanceStatusDetails =
  | (typeof NameInstanceStatusDetails)[keyof typeof NameInstanceStatusDetails]
  | (string & {});

export const nameInstanceStatusDetailsSchema: EnumSchema<NameInstanceStatusDetails> =
  s.enumOf<NameInstanceStatusDetails>(NameInstanceStatusDetails);
