import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fleetSpotCapacityRebalanceSchema,
  type FleetSpotCapacityRebalance,
} from "./fleet-spot-capacity-rebalance.js";

export type FleetSpotMaintenanceStrategies = {
  capacityRebalance?: FleetSpotCapacityRebalance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetSpotMaintenanceStrategiesSchema: Schema<FleetSpotMaintenanceStrategies> =
  s.object<FleetSpotMaintenanceStrategies>(
    {
      capacityRebalance: s.optional(s.lazy(() => fleetSpotCapacityRebalanceSchema)),
      _keysMap: {
        capacityRebalance: "CapacityRebalance",
      },
    },
    { additionalProperties: s.json() },
  );
