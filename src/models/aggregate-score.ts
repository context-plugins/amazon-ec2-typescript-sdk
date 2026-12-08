import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The score for all instance type and Availability Zone combinations in the request together. A
 * high aggregate score with lower individual scores means that no single combination can support
 * the full request, but the combinations together can.
 */
export const AggregateScore = {
  High: "high",
  Medium: "medium",
  Low: "low",
  Unsupported: "unsupported",
} as const;
export type AggregateScore = (typeof AggregateScore)[keyof typeof AggregateScore] | (string & {});

export const aggregateScoreSchema: EnumSchema<AggregateScore> = s.enumOf<AggregateScore>(AggregateScore);
