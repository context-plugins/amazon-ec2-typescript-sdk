import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How well the combination can support the requested capacity right now. high means that the
 * combination holds several times the requested amount. medium means that it can cover the request
 * with little to spare. low means that it holds less than the requested amount.
 */
export const Score = {
  High: "high",
  Medium: "medium",
  Low: "low",
  Unsupported: "unsupported",
} as const;
export type Score = (typeof Score)[keyof typeof Score] | (string & {});

export const scoreSchema: EnumSchema<Score> = s.enumOf<Score>(Score);
