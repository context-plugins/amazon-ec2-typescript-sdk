import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IcmpTypeCode = {
  /** The ICMP code. A value of -1 means all codes for the specified ICMP type. */
  code?: number;
  /** The ICMP type. A value of -1 means all types. */
  type?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const icmpTypeCodeSchema: Schema<IcmpTypeCode> = s.object<IcmpTypeCode>(
  {
    code: s.optional(s.int()),
    type: s.optional(s.int()),
    _keysMap: {
      code: "Code",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
