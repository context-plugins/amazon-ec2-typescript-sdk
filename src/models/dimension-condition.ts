import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonSchema, type Comparison } from "./comparison.js";
import { dimensionSchema, type Dimension } from "./dimension.js";

export type DimensionCondition = {
  /** The name of the dimension to filter by. */
  dimension?: Dimension;
  /** The comparison operator to use for the filter. */
  comparison?: Comparison;
  /**
   * The list of values to match against the specified dimension. For 'equals' comparison, only the
   * first value is used. For 'in' comparison, any matching value will satisfy the condition.
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dimensionConditionSchema: Schema<DimensionCondition> = s.object<DimensionCondition>(
  {
    dimension: s.optional(s.lazy(() => dimensionSchema)),
    comparison: s.optional(s.lazy(() => comparisonSchema)),
    values: s.optional(s.array(s.string())),
    _keysMap: {
      dimension: "Dimension",
      comparison: "Comparison",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
