import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instancePlatformSchema, type InstancePlatform } from "./instance-platform.js";
import { instanceTypeSchema, type InstanceType } from "./instance-type.js";

export type FleetCapacityReservation = {
  /** The ID of the Capacity Reservation. */
  capacityReservationId?: string;
  /** The ID of the Availability Zone in which the Capacity Reservation reserves capacity. */
  availabilityZoneId?: string;
  /** The instance type for which the Capacity Reservation reserves capacity. */
  instanceType?: InstanceType;
  /** The type of operating system for which the Capacity Reservation reserves capacity. */
  instancePlatform?: InstancePlatform;
  /** The Availability Zone in which the Capacity Reservation reserves capacity. */
  availabilityZone?: string;
  /** The total number of instances for which the Capacity Reservation reserves capacity. */
  totalInstanceCount?: number;
  /**
   * The number of capacity units fulfilled by the Capacity Reservation. For more information, see
   * Total target capacity in the Amazon EC2 User Guide.
   */
  fulfilledCapacity?: number;
  /**
   * Indicates whether the Capacity Reservation reserves capacity for EBS-optimized instance types.
   */
  ebsOptimized?: boolean;
  /** The date and time at which the Capacity Reservation was created. */
  createDate?: Date;
  /**
   * The weight of the instance type in the Capacity Reservation Fleet. For more information, see
   * Instance type weight in the Amazon EC2 User Guide.
   */
  weight?: number;
  /**
   * The priority of the instance type in the Capacity Reservation Fleet. For more information, see
   * Instance type priority in the Amazon EC2 User Guide.
   */
  priority?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetCapacityReservationSchema: Schema<FleetCapacityReservation> =
  s.object<FleetCapacityReservation>(
    {
      capacityReservationId: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      instanceType: s.optional(s.lazy(() => instanceTypeSchema)),
      instancePlatform: s.optional(s.lazy(() => instancePlatformSchema)),
      availabilityZone: s.optional(s.string()),
      totalInstanceCount: s.optional(s.int()),
      fulfilledCapacity: s.optional(s.float64()),
      ebsOptimized: s.optional(s.boolean()),
      createDate: s.optional(s.dateTime()),
      weight: s.optional(s.float64()),
      priority: s.optional(s.int()),
      _keysMap: {
        capacityReservationId: "CapacityReservationId",
        availabilityZoneId: "AvailabilityZoneId",
        instanceType: "InstanceType",
        instancePlatform: "InstancePlatform",
        availabilityZone: "AvailabilityZone",
        totalInstanceCount: "TotalInstanceCount",
        fulfilledCapacity: "FulfilledCapacity",
        ebsOptimized: "EbsOptimized",
        createDate: "CreateDate",
        weight: "Weight",
        priority: "Priority",
      },
    },
    { additionalProperties: s.json() },
  );
