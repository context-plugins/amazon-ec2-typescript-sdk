import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceTypeItemSchema, type InstanceTypeItem } from "./instance-type-item.js";

export type InstanceTypeSpecification = {
  /** The instance types that the AMI supports. */
  supportedInstanceTypes?: InstanceTypeItem[];
  /** The instance types that the AMI does not support. */
  unsupportedInstanceTypes?: InstanceTypeItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceTypeSpecificationSchema: Schema<InstanceTypeSpecification> =
  s.object<InstanceTypeSpecification>(
    {
      supportedInstanceTypes: s.optional(s.array(s.lazy(() => instanceTypeItemSchema))),
      unsupportedInstanceTypes: s.optional(s.array(s.lazy(() => instanceTypeItemSchema))),
      _keysMap: {
        supportedInstanceTypes: "SupportedInstanceTypes",
        unsupportedInstanceTypes: "UnsupportedInstanceTypes",
      },
    },
    { additionalProperties: s.json() },
  );
