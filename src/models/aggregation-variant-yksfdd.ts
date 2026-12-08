import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The aggregation setting for the application status check. When set to included, the result of
 * this check contributes to the instance-level application status reported by
 * DescribeApplicationStatus. When set to excluded, the check runs independently and does not affect
 * the instance-level status. Valid values: included | excluded.
 */
export const AggregationVariantYksfdd = {
  Included: "included",
  Excluded: "excluded",
} as const;
export type AggregationVariantYksfdd =
  | (typeof AggregationVariantYksfdd)[keyof typeof AggregationVariantYksfdd]
  | (string & {});

export const aggregationVariantYksfddSchema: EnumSchema<AggregationVariantYksfdd> =
  s.enumOf<AggregationVariantYksfdd>(AggregationVariantYksfdd);
