import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityManagerTagDimension = {
  /** The tag key. */
  key?: string;
  /** The tag value. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityManagerTagDimensionSchema: Schema<CapacityManagerTagDimension> =
  s.object<CapacityManagerTagDimension>(
    {
      key: s.optional(s.string()),
      value: s.optional(s.string()),
      _keysMap: {
        key: "Key",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
