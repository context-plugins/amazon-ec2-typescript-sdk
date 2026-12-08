import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  allocationStrategyPrioritizedWithoutLowestpriceSchema,
  type AllocationStrategyPrioritizedWithoutLowestprice,
} from "./allocation-strategy-prioritized-without-lowestprice.js";
import {
  fleetCapacityReservationTargetRequestSchema,
  type FleetCapacityReservationTargetRequest,
} from "./fleet-capacity-reservation-target-request.js";
import {
  reservationTypeAmazonElasticComputeCloudFleetApiSchema,
  type ReservationTypeAmazonElasticComputeCloudFleetApi,
} from "./reservation-type-amazon-elastic-compute-cloud-fleet-api.js";
import {
  reservedCapacityFallbackOptionsRequestSchema,
  type ReservedCapacityFallbackOptionsRequest,
} from "./reserved-capacity-fallback-options-request.js";

export type ReservedCapacityOptionsRequest = {
  /**
   * The strategy that determines the order in which EC2 Fleet launches instances across the
   * reservation types that you specify. The only supported value is prioritized, which launches
   * instances in the priority order that you specify in your launch template overrides. If you
   * don't specify an allocation strategy, instances are launched in a random order.
   */
  allocationStrategy?: AllocationStrategyPrioritizedWithoutLowestprice;
  /**
   * The types of Capacity Reservations to use for fulfilling the EC2 Fleet request. This is an
   * ordered list: EC2 Fleet attempts to launch instances into each Capacity Reservation type in the
   * order that you specify them before moving on to the next type.
   */
  reservationTypes?: ReservationTypeAmazonElasticComputeCloudFleetApi[];
  capacityReservationTarget?: FleetCapacityReservationTargetRequest;
  reservedCapacityFallbackOptions?: ReservedCapacityFallbackOptionsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedCapacityOptionsRequestSchema: Schema<ReservedCapacityOptionsRequest> =
  s.object<ReservedCapacityOptionsRequest>(
    {
      allocationStrategy: s.optional(s.lazy(() => allocationStrategyPrioritizedWithoutLowestpriceSchema)),
      reservationTypes: s.optional(
        s.array(s.lazy(() => reservationTypeAmazonElasticComputeCloudFleetApiSchema)),
      ),
      capacityReservationTarget: s.optional(s.lazy(() => fleetCapacityReservationTargetRequestSchema)),
      reservedCapacityFallbackOptions: s.optional(s.lazy(() => reservedCapacityFallbackOptionsRequestSchema)),
      _keysMap: {
        allocationStrategy: "AllocationStrategy",
        reservationTypes: "ReservationTypes",
        capacityReservationTarget: "CapacityReservationTarget",
        reservedCapacityFallbackOptions: "ReservedCapacityFallbackOptions",
      },
    },
    { additionalProperties: s.json() },
  );
