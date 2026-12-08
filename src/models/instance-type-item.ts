import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceTypeItem = {
  /** The instance type or wildcard pattern (for example, t3.* or m5.large). */
  instanceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceTypeItemSchema: Schema<InstanceTypeItem> = s.object<InstanceTypeItem>(
  {
    instanceType: s.optional(s.string()),
    _keysMap: {
      instanceType: "InstanceType",
    },
  },
  { additionalProperties: s.json() },
);
