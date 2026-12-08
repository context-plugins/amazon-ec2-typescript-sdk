import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreationDateConditionRequest = {
  /**
   * The maximum number of days that have elapsed since the image was created. For example, a value
   * of 300 allows images that were created within the last 300 days.
   */
  maximumDaysSinceCreated?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const creationDateConditionRequestSchema: Schema<CreationDateConditionRequest> =
  s.object<CreationDateConditionRequest>(
    {
      maximumDaysSinceCreated: s.optional(s.int()),
      _keysMap: {
        maximumDaysSinceCreated: "MaximumDaysSinceCreated",
      },
    },
    { additionalProperties: s.json() },
  );
