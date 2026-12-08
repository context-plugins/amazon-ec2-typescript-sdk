import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FilterPortRange = {
  /** The first port in the range. */
  fromPort?: number;
  /** The last port in the range. */
  toPort?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterPortRangeSchema: Schema<FilterPortRange> = s.object<FilterPortRange>(
  {
    fromPort: s.optional(s.int()),
    toPort: s.optional(s.int()),
    _keysMap: {
      fromPort: "FromPort",
      toPort: "ToPort",
    },
  },
  { additionalProperties: s.json() },
);
