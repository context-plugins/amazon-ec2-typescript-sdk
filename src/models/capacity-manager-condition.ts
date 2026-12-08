import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionConditionSchema, type DimensionCondition } from "./dimension-condition.js";

export type CapacityManagerCondition = {
  dimensionCondition?: DimensionCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityManagerConditionSchema: Schema<CapacityManagerCondition> =
  s.object<CapacityManagerCondition>(
    {
      dimensionCondition: s.optional(s.lazy(() => dimensionConditionSchema)),
      _keysMap: {
        dimensionCondition: "DimensionCondition",
      },
    },
    { additionalProperties: s.json() },
  );
