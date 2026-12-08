import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  allocationStrategyPrioritizedWithoutLowestpriceSchema,
  type AllocationStrategyPrioritizedWithoutLowestprice,
} from "./allocation-strategy-prioritized-without-lowestprice.js";
import {
  reservationTypeAmazonElasticComputeCloudFleetApiSchema,
  type ReservationTypeAmazonElasticComputeCloudFleetApi,
} from "./reservation-type-amazon-elastic-compute-cloud-fleet-api.js";
import {
  reservedCapacityFallbackOptionsSchema,
  type ReservedCapacityFallbackOptions,
} from "./reserved-capacity-fallback-options.js";

export type ReservedCapacityOptions = {
  /**
   * The strategy that determines the order in which EC2 Fleet launches instances across the
   * reservation types that you specify. The only supported value is prioritized, which launches
   * instances in the priority order that you specify in your launch template overrides. If you
   * don't specify an allocation strategy, instances are launched in a random order.
   */
  allocationStrategy?: AllocationStrategyPrioritizedWithoutLowestprice;
  /** The types of Capacity Reservations used for fulfilling the EC2 Fleet request. */
  reservationTypes?: ReservationTypeAmazonElasticComputeCloudFleetApi[];
  reservedCapacityFallbackOptions?: ReservedCapacityFallbackOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedCapacityOptionsSchema: Schema<ReservedCapacityOptions> =
  s.object<ReservedCapacityOptions>(
    {
      allocationStrategy: s.optional(s.lazy(() => allocationStrategyPrioritizedWithoutLowestpriceSchema)),
      reservationTypes: s.optional(
        s.array(s.lazy(() => reservationTypeAmazonElasticComputeCloudFleetApiSchema)),
      ),
      reservedCapacityFallbackOptions: s.optional(s.lazy(() => reservedCapacityFallbackOptionsSchema)),
      _keysMap: {
        allocationStrategy: "AllocationStrategy",
        reservationTypes: "ReservationTypes",
        reservedCapacityFallbackOptions: "ReservedCapacityFallbackOptions",
      },
    },
    { additionalProperties: s.json() },
  );
