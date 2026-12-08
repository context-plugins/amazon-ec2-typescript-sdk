import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpamPublicAddressTag = {
  /** The tag's key. */
  key?: string;
  /** The tag's value. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPublicAddressTagSchema: Schema<IpamPublicAddressTag> = s.object<IpamPublicAddressTag>(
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
