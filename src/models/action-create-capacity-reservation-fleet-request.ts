import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceMatchCriteriaAmazonElasticComputeCloudCapacityReservationFleetApiSchema,
  type InstanceMatchCriteriaAmazonElasticComputeCloudCapacityReservationFleetApi,
} from "./instance-match-criteria-amazon-elastic-compute-cloud-capacity-reservation-fleet-api.js";
import {
  instanceRequirementsRequestSchema,
  type InstanceRequirementsRequest,
} from "./instance-requirements-request.js";
import {
  reservationFleetInstanceSpecificationSchema,
  type ReservationFleetInstanceSpecification,
} from "./reservation-fleet-instance-specification.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import { tenancyVariantZqhcoaSchema, type TenancyVariantZqhcoa } from "./tenancy-variant-zqhcoa.js";

export type ActionCreateCapacityReservationFleetRequest = {
  /** @default "CreateCapacityReservationFleet" */
  action?: "CreateCapacityReservationFleet";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The strategy used by the Capacity Reservation Fleet to determine which of the specified
   * instance types to use. Currently, only the prioritized allocation strategy is supported. For
   * more information, see Allocation strategy in the Amazon EC2 User Guide. Valid values:
   * prioritized
   */
  allocationStrategy?: string;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensure Idempotency.
   */
  clientToken?: string;
  /** Information about the instance types for which to reserve the capacity. */
  instanceTypeSpecifications?: ReservationFleetInstanceSpecification[];
  instanceRequirements?: InstanceRequirementsRequest;
  /** Reserved for internal use. */
  availabilityZone?: string;
  /** Reserved for internal use. */
  availabilityZoneId?: string;
  /**
   * Indicates the tenancy of the Capacity Reservation Fleet. All Capacity Reservations in the Fleet
   * inherit this tenancy. The Capacity Reservation Fleet can have one of the following tenancy
   * settings: default - The Capacity Reservation Fleet is created on hardware that is shared with
   * other Amazon Web Services accounts. dedicated - The Capacity Reservations are created on
   * single-tenant hardware that is dedicated to a single Amazon Web Services account.
   */
  tenancy?: TenancyVariantZqhcoa;
  /**
   * The total number of capacity units to be reserved by the Capacity Reservation Fleet. This
   * value, together with the instance type weights that you assign to each instance type used by
   * the Fleet determine the number of instances for which the Fleet reserves capacity. Both values
   * are based on units that make sense for your workload. For more information, see Total target
   * capacity in the Amazon EC2 User Guide.
   */
  totalTargetCapacity: number;
  /**
   * The date and time at which the Capacity Reservation Fleet expires. When the Capacity
   * Reservation Fleet expires, its state changes to expired and all of the Capacity Reservations in
   * the Fleet expire. The Capacity Reservation Fleet expires within an hour after the specified
   * time. For example, if you specify 5/31/2019, 13:30:55, the Capacity Reservation Fleet is
   * guaranteed to expire between 13:30:55 and 14:30:55 on 5/31/2019.
   */
  endDate?: Date;
  /**
   * Indicates the type of instance launches that the Capacity Reservation Fleet accepts. All
   * Capacity Reservations in the Fleet inherit this instance matching criteria. Currently, Capacity
   * Reservation Fleets support open instance matching criteria only. This means that instances that
   * have matching attributes (instance type, platform, and Availability Zone) run in the Capacity
   * Reservations automatically. Instances do not need to explicitly target a Capacity Reservation
   * Fleet to use its reserved capacity.
   */
  instanceMatchCriteria?: InstanceMatchCriteriaAmazonElasticComputeCloudCapacityReservationFleetApi;
  /**
   * The tags to assign to the Capacity Reservation Fleet. The tags are automatically assigned to
   * the Capacity Reservations in the Fleet.
   */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateCapacityReservationFleetRequestSchema: Schema<ActionCreateCapacityReservationFleetRequest> =
  s.object<ActionCreateCapacityReservationFleetRequest>(
    {
      action: s.defaulted(s.literal("CreateCapacityReservationFleet"), "CreateCapacityReservationFleet"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      allocationStrategy: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      instanceTypeSpecifications: s.optional(
        s.array(s.lazy(() => reservationFleetInstanceSpecificationSchema)),
      ),
      instanceRequirements: s.optional(s.lazy(() => instanceRequirementsRequestSchema)),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      tenancy: s.optional(s.lazy(() => tenancyVariantZqhcoaSchema)),
      totalTargetCapacity: s.int(),
      endDate: s.optional(s.dateTime()),
      instanceMatchCriteria: s.optional(
        s.lazy(() => instanceMatchCriteriaAmazonElasticComputeCloudCapacityReservationFleetApiSchema),
      ),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        allocationStrategy: "AllocationStrategy",
        clientToken: "ClientToken",
        instanceTypeSpecifications: "InstanceTypeSpecifications",
        instanceRequirements: "InstanceRequirements",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        tenancy: "Tenancy",
        totalTargetCapacity: "TotalTargetCapacity",
        endDate: "EndDate",
        instanceMatchCriteria: "InstanceMatchCriteria",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
