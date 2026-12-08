import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PortRange = {
  /** The first port in the range. */
  from?: number;
  /** The last port in the range. */
  to?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portRangeSchema: Schema<PortRange> = s.object<PortRange>(
  {
    from: s.optional(s.int()),
    to: s.optional(s.int()),
    _keysMap: {
      from: "From",
      to: "To",
    },
  },
  { additionalProperties: s.json() },
);
