import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usageStrategySchema, type UsageStrategy } from "./usage-strategy.js";

export type CapacityReservationOptionsRequest = {
  /**
   * Indicates whether to use unused Capacity Reservations for fulfilling On-Demand capacity. If you
   * specify use-capacity-reservations-first, the fleet uses unused Capacity Reservations to fulfill
   * On-Demand capacity up to the target On-Demand capacity. If multiple instance pools have unused
   * Capacity Reservations, the On-Demand allocation strategy (lowest-price or prioritized) is
   * applied. If the number of unused Capacity Reservations is less than the On-Demand target
   * capacity, the remaining On-Demand target capacity is launched according to the On-Demand
   * allocation strategy (lowest-price or prioriti
   */
  usageStrategy?: UsageStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationOptionsRequestSchema: Schema<CapacityReservationOptionsRequest> =
  s.object<CapacityReservationOptionsRequest>(
    {
      usageStrategy: s.optional(s.lazy(() => usageStrategySchema)),
      _keysMap: {
        usageStrategy: "UsageStrategy",
      },
    },
    { additionalProperties: s.json() },
  );
