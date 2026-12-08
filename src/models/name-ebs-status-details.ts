import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the attached EBS status check. */
export const NameEbsStatusDetails = {
  Reachability: "reachability",
} as const;
export type NameEbsStatusDetails =
  | (typeof NameEbsStatusDetails)[keyof typeof NameEbsStatusDetails]
  | (string & {});

export const nameEbsStatusDetailsSchema: EnumSchema<NameEbsStatusDetails> =
  s.enumOf<NameEbsStatusDetails>(NameEbsStatusDetails);
