import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeprecationTimeConditionRequest = {
  /**
   * The maximum number of days that have elapsed since the image was deprecated. Set to 0 to
   * exclude all deprecated images.
   */
  maximumDaysSinceDeprecated?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deprecationTimeConditionRequestSchema: Schema<DeprecationTimeConditionRequest> =
  s.object<DeprecationTimeConditionRequest>(
    {
      maximumDaysSinceDeprecated: s.optional(s.int()),
      _keysMap: {
        maximumDaysSinceDeprecated: "MaximumDaysSinceDeprecated",
      },
    },
    { additionalProperties: s.json() },
  );
