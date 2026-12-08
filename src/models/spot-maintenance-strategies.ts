import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spotCapacityRebalanceSchema, type SpotCapacityRebalance } from "./spot-capacity-rebalance.js";

export type SpotMaintenanceStrategies = {
  capacityRebalance?: SpotCapacityRebalance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotMaintenanceStrategiesSchema: Schema<SpotMaintenanceStrategies> =
  s.object<SpotMaintenanceStrategies>(
    {
      capacityRebalance: s.optional(s.lazy(() => spotCapacityRebalanceSchema)),
      _keysMap: {
        capacityRebalance: "CapacityRebalance",
      },
    },
    { additionalProperties: s.json() },
  );
