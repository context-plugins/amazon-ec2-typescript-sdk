import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RequestIpamResourceTag = {
  /**
   * The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag
   * with a specific key, regardless of the tag value.
   */
  key?: string;
  /** The value for the tag. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestIpamResourceTagSchema: Schema<RequestIpamResourceTag> = s.object<RequestIpamResourceTag>(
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
