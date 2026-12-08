import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceTypeInfoFromInstanceRequirements = {
  /** The matching instance type. */
  instanceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceTypeInfoFromInstanceRequirementsSchema: Schema<InstanceTypeInfoFromInstanceRequirements> =
  s.object<InstanceTypeInfoFromInstanceRequirements>(
    {
      instanceType: s.optional(s.string()),
      _keysMap: {
        instanceType: "InstanceType",
      },
    },
    { additionalProperties: s.json() },
  );
