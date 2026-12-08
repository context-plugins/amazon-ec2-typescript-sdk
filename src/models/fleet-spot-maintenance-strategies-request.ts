import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fleetSpotCapacityRebalanceRequestSchema,
  type FleetSpotCapacityRebalanceRequest,
} from "./fleet-spot-capacity-rebalance-request.js";

export type FleetSpotMaintenanceStrategiesRequest = {
  capacityRebalance?: FleetSpotCapacityRebalanceRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetSpotMaintenanceStrategiesRequestSchema: Schema<FleetSpotMaintenanceStrategiesRequest> =
  s.object<FleetSpotMaintenanceStrategiesRequest>(
    {
      capacityRebalance: s.optional(s.lazy(() => fleetSpotCapacityRebalanceRequestSchema)),
      _keysMap: {
        capacityRebalance: "CapacityRebalance",
      },
    },
    { additionalProperties: s.json() },
  );
