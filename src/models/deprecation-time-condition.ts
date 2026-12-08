import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeprecationTimeCondition = {
  /**
   * The maximum number of days that have elapsed since the image was deprecated. When set to 0, no
   * deprecated images are allowed.
   */
  maximumDaysSinceDeprecated?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deprecationTimeConditionSchema: Schema<DeprecationTimeCondition> =
  s.object<DeprecationTimeCondition>(
    {
      maximumDaysSinceDeprecated: s.optional(s.int()),
      _keysMap: {
        maximumDaysSinceDeprecated: "MaximumDaysSinceDeprecated",
      },
    },
    { additionalProperties: s.json() },
  );
