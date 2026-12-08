import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceCapacity = {
  /**
   * The number of instances that can be launched onto the Dedicated Host based on the host's
   * available capacity.
   */
  availableCapacity?: number;
  /** The instance type supported by the Dedicated Host. */
  instanceType?: string;
  /**
   * The total number of instances that can be launched onto the Dedicated Host if there are no
   * instances running on it.
   */
  totalCapacity?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceCapacitySchema: Schema<InstanceCapacity> = s.object<InstanceCapacity>(
  {
    availableCapacity: s.optional(s.int()),
    instanceType: s.optional(s.string()),
    totalCapacity: s.optional(s.int()),
    _keysMap: {
      availableCapacity: "AvailableCapacity",
      instanceType: "InstanceType",
      totalCapacity: "TotalCapacity",
    },
  },
  { additionalProperties: s.json() },
);
