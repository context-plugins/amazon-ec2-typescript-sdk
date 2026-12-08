import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instancePlatformReservationFleetInstanceSpecificationSchema,
  type InstancePlatformReservationFleetInstanceSpecification,
} from "./instance-platform-reservation-fleet-instance-specification.js";
import {
  instanceTypeReservationFleetInstanceSpecificationSchema,
  type InstanceTypeReservationFleetInstanceSpecification,
} from "./instance-type-reservation-fleet-instance-specification.js";

export type ReservationFleetInstanceSpecification = {
  /** The instance type for which the Capacity Reservation Fleet reserves capacity. */
  instanceType?: InstanceTypeReservationFleetInstanceSpecification;
  /** The type of operating system for which the Capacity Reservation Fleet reserves capacity. */
  instancePlatform?: InstancePlatformReservationFleetInstanceSpecification;
  /**
   * The number of capacity units provided by the specified instance type. This value, together with
   * the total target capacity that you specify for the Fleet determine the number of instances for
   * which the Fleet reserves capacity. Both values are based on units that make sense for your
   * workload. For more information, see Total target capacity in the Amazon EC2 User Guide.
   */
  weight?: number;
  /**
   * The Availability Zone in which the Capacity Reservation Fleet reserves the capacity. A Capacity
   * Reservation Fleet can't span Availability Zones. All instance type specifications that you
   * specify for the Fleet must use the same Availability Zone.
   */
  availabilityZone?: string;
  /**
   * The ID of the Availability Zone in which the Capacity Reservation Fleet reserves the capacity.
   * A Capacity Reservation Fleet can't span Availability Zones. All instance type specifications
   * that you specify for the Fleet must use the same Availability Zone.
   */
  availabilityZoneId?: string;
  /**
   * Indicates whether the Capacity Reservation Fleet supports EBS-optimized instances types. This
   * optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack
   * to provide optimal I/O performance. This optimization isn't available with all instance types.
   * Additional usage charges apply when using EBS-optimized instance types.
   */
  ebsOptimized?: boolean;
  /**
   * The priority to assign to the instance type. This value is used to determine which of the
   * instance types specified for the Fleet should be prioritized for use. A lower value indicates a
   * high priority. For more information, see Instance type priority in the Amazon EC2 User Guide.
   */
  priority?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationFleetInstanceSpecificationSchema: Schema<ReservationFleetInstanceSpecification> =
  s.object<ReservationFleetInstanceSpecification>(
    {
      instanceType: s.optional(s.lazy(() => instanceTypeReservationFleetInstanceSpecificationSchema)),
      instancePlatform: s.optional(s.lazy(() => instancePlatformReservationFleetInstanceSpecificationSchema)),
      weight: s.optional(s.float64()),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      ebsOptimized: s.optional(s.boolean()),
      priority: s.optional(s.int()),
      _keysMap: {
        instanceType: "InstanceType",
        instancePlatform: "InstancePlatform",
        weight: "Weight",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        ebsOptimized: "EbsOptimized",
        priority: "Priority",
      },
    },
    { additionalProperties: s.json() },
  );
