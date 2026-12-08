import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fleetCapacityReservationSchema,
  type FleetCapacityReservation,
} from "./fleet-capacity-reservation.js";
import {
  instanceMatchCriteriaAmazonElasticComputeCloudCapacityReservationFleetApiSchema,
  type InstanceMatchCriteriaAmazonElasticComputeCloudCapacityReservationFleetApi,
} from "./instance-match-criteria-amazon-elastic-compute-cloud-capacity-reservation-fleet-api.js";
import {
  instanceRequirementsRequestSchema,
  type InstanceRequirementsRequest,
} from "./instance-requirements-request.js";
import {
  stateAmazonElasticComputeCloudCapacityReservationFleetApiSchema,
  type StateAmazonElasticComputeCloudCapacityReservationFleetApi,
} from "./state-amazon-elastic-compute-cloud-capacity-reservation-fleet-api.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  tenancyAmazonElasticComputeCloudCapacityReservationFleetApiSchema,
  type TenancyAmazonElasticComputeCloudCapacityReservationFleetApi,
} from "./tenancy-amazon-elastic-compute-cloud-capacity-reservation-fleet-api.js";

export type CapacityReservationFleet = {
  /** The ID of the Capacity Reservation Fleet. */
  capacityReservationFleetId?: string;
  /** The ARN of the Capacity Reservation Fleet. */
  capacityReservationFleetArn?: string;
  /**
   * The state of the Capacity Reservation Fleet. Possible states include: submitted - The Capacity
   * Reservation Fleet request has been submitted and Amazon Elastic Compute Cloud is preparing to
   * create the Capacity Reservations. modifying - The Capacity Reservation Fleet is being modified.
   * The Fleet remains in this state until the modification is complete. active - The Capacity
   * Reservation Fleet has fulfilled its total target capacity and it is attempting to maintain this
   * capacity. The Fleet remains in this state until it is modified or deleted. partially_fulfilled
   * - The Capacity Reservation Fleet h
   */
  state?: StateAmazonElasticComputeCloudCapacityReservationFleetApi;
  /**
   * The total number of capacity units for which the Capacity Reservation Fleet reserves capacity.
   * For more information, see Total target capacity in the Amazon EC2 User Guide.
   */
  totalTargetCapacity?: number;
  /** The capacity units that have been fulfilled. */
  totalFulfilledCapacity?: number;
  /**
   * The tenancy of the Capacity Reservation Fleet. Tenancies include: default - The Capacity
   * Reservation Fleet is created on hardware that is shared with other Amazon Web Services
   * accounts. dedicated - The Capacity Reservation Fleet is created on single-tenant hardware that
   * is dedicated to a single Amazon Web Services account.
   */
  tenancy?: TenancyAmazonElasticComputeCloudCapacityReservationFleetApi;
  /** The date and time at which the Capacity Reservation Fleet expires. */
  endDate?: Date;
  /** The date and time at which the Capacity Reservation Fleet was created. */
  createTime?: Date;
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
   * The strategy used by the Capacity Reservation Fleet to determine which of the specified
   * instance types to use. For more information, see For more information, see Allocation strategy
   * in the Amazon EC2 User Guide.
   */
  allocationStrategy?: string;
  /** Information about the instance types for which to reserve the capacity. */
  instanceTypeSpecifications?: FleetCapacityReservation[];
  instanceRequirements?: InstanceRequirementsRequest;
  /** Reserved for internal use. */
  availabilityZone?: string;
  /** Reserved for internal use. */
  availabilityZoneId?: string;
  /** The tags assigned to the Capacity Reservation Fleet. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationFleetSchema: Schema<CapacityReservationFleet> =
  s.object<CapacityReservationFleet>(
    {
      capacityReservationFleetId: s.optional(s.string()),
      capacityReservationFleetArn: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudCapacityReservationFleetApiSchema)),
      totalTargetCapacity: s.optional(s.int()),
      totalFulfilledCapacity: s.optional(s.float64()),
      tenancy: s.optional(s.lazy(() => tenancyAmazonElasticComputeCloudCapacityReservationFleetApiSchema)),
      endDate: s.optional(s.dateTime()),
      createTime: s.optional(s.dateTime()),
      instanceMatchCriteria: s.optional(
        s.lazy(() => instanceMatchCriteriaAmazonElasticComputeCloudCapacityReservationFleetApiSchema),
      ),
      allocationStrategy: s.optional(s.string()),
      instanceTypeSpecifications: s.optional(s.array(s.lazy(() => fleetCapacityReservationSchema))),
      instanceRequirements: s.optional(s.lazy(() => instanceRequirementsRequestSchema)),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        capacityReservationFleetId: "CapacityReservationFleetId",
        capacityReservationFleetArn: "CapacityReservationFleetArn",
        state: "State",
        totalTargetCapacity: "TotalTargetCapacity",
        totalFulfilledCapacity: "TotalFulfilledCapacity",
        tenancy: "Tenancy",
        endDate: "EndDate",
        createTime: "CreateTime",
        instanceMatchCriteria: "InstanceMatchCriteria",
        allocationStrategy: "AllocationStrategy",
        instanceTypeSpecifications: "InstanceTypeSpecifications",
        instanceRequirements: "InstanceRequirements",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
