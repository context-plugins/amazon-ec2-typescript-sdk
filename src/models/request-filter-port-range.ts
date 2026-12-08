import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RequestFilterPortRange = {
  /** The first port in the range. */
  fromPort?: number;
  /** The last port in the range. */
  toPort?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestFilterPortRangeSchema: Schema<RequestFilterPortRange> = s.object<RequestFilterPortRange>(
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
