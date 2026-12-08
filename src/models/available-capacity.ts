import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceCapacitySchema, type InstanceCapacity } from "./instance-capacity.js";

export type AvailableCapacity = {
  /**
   * The number of instances that can be launched onto the Dedicated Host depending on the host's
   * available capacity. For Dedicated Hosts that support multiple instance types, this parameter
   * represents the number of instances for each instance size that is supported on the host.
   */
  availableInstanceCapacity?: InstanceCapacity[];
  /** The number of vCPUs available for launching instances onto the Dedicated Host. */
  availableVCpus?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availableCapacitySchema: Schema<AvailableCapacity> = s.object<AvailableCapacity>(
  {
    availableInstanceCapacity: s.optional(s.array(s.lazy(() => instanceCapacitySchema))),
    availableVCpus: s.optional(s.int()),
    _keysMap: {
      availableInstanceCapacity: "AvailableInstanceCapacity",
      availableVCpus: "AvailableVCpus",
    },
  },
  { additionalProperties: s.json() },
);
