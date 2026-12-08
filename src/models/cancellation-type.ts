import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of cancellation charge. Possible values include commitment-wind-down. */
export const CancellationType = {
  CommitmentWindDown: "commitment-wind-down",
} as const;
export type CancellationType = (typeof CancellationType)[keyof typeof CancellationType] | (string & {});

export const cancellationTypeSchema: EnumSchema<CancellationType> =
  s.enumOf<CancellationType>(CancellationType);
