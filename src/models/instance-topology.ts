import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceTopology = {
  /** The instance ID. */
  instanceId?: string;
  /** The instance type. */
  instanceType?: string;
  /** The name of the placement group that the instance is in. */
  groupName?: string;
  /**
   * The network nodes. The nodes are hashed based on your account. Instances from different
   * accounts running under the same server will return a different hashed list of strings. The
   * value is null or empty if: The instance type is not supported. The instance is in a state other
   * than running.
   */
  networkNodes?: string[];
  /** The name of the Availability Zone or Local Zone that the instance is in. */
  availabilityZone?: string;
  /** The ID of the Availability Zone or Local Zone that the instance is in. */
  zoneId?: string;
  /**
   * The ID of the Capacity Block. This parameter is only supported for UltraServer instances and
   * identifies instances within the UltraServer domain.
   */
  capacityBlockId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceTopologySchema: Schema<InstanceTopology> = s.object<InstanceTopology>(
  {
    instanceId: s.optional(s.string()),
    instanceType: s.optional(s.string()),
    groupName: s.optional(s.string()),
    networkNodes: s.optional(s.array(s.string())),
    availabilityZone: s.optional(s.string()),
    zoneId: s.optional(s.string()),
    capacityBlockId: s.optional(s.string()),
    _keysMap: {
      instanceId: "InstanceId",
      instanceType: "InstanceType",
      groupName: "GroupName",
      networkNodes: "NetworkNodes",
      availabilityZone: "AvailabilityZone",
      zoneId: "ZoneId",
      capacityBlockId: "CapacityBlockId",
    },
  },
  { additionalProperties: s.json() },
);
