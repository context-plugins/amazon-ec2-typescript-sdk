import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityReservationTopology = {
  /** The ID of the Capacity Reservation. */
  capacityReservationId?: string;
  /**
   * The ID of the Capacity Block. This parameter is only supported for UltraServer instances and
   * identifies instances within the UltraServer domain.
   */
  capacityBlockId?: string;
  /**
   * The current state of the Capacity Reservation. For the list of possible states, see
   * DescribeCapacityReservations.
   */
  state?: string;
  /** The instance type. */
  instanceType?: string;
  /** The name of the placement group that the Capacity Reservation is in. */
  groupName?: string;
  /**
   * The network nodes. The nodes are hashed based on your account. Capacity Reservations from
   * different accounts running under the same server will return a different hashed list of
   * strings. The value is null or empty if: The instance type is not supported. The Capacity
   * Reservation is in a state other than active or pending.
   */
  networkNodes?: string[];
  /** The ID of the Availability Zone or Local Zone that the Capacity Reservation is in. */
  availabilityZoneId?: string;
  /** The name of the Availability Zone or Local Zone that the Capacity Reservation is in. */
  availabilityZone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationTopologySchema: Schema<CapacityReservationTopology> =
  s.object<CapacityReservationTopology>(
    {
      capacityReservationId: s.optional(s.string()),
      capacityBlockId: s.optional(s.string()),
      state: s.optional(s.string()),
      instanceType: s.optional(s.string()),
      groupName: s.optional(s.string()),
      networkNodes: s.optional(s.array(s.string())),
      availabilityZoneId: s.optional(s.string()),
      availabilityZone: s.optional(s.string()),
      _keysMap: {
        capacityReservationId: "CapacityReservationId",
        capacityBlockId: "CapacityBlockId",
        state: "State",
        instanceType: "InstanceType",
        groupName: "GroupName",
        networkNodes: "NetworkNodes",
        availabilityZoneId: "AvailabilityZoneId",
        availabilityZone: "AvailabilityZone",
      },
    },
    { additionalProperties: s.json() },
  );
