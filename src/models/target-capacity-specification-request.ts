import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  defaultTargetCapacityTypeSchema,
  type DefaultTargetCapacityType,
} from "./default-target-capacity-type.js";
import { targetCapacityUnitTypeSchema, type TargetCapacityUnitType } from "./target-capacity-unit-type.js";

export type TargetCapacitySpecificationRequest = {
  /** The number of units to request, filled using the default target capacity type. */
  totalTargetCapacity: number;
  /** The number of On-Demand units to request. */
  onDemandTargetCapacity?: number;
  /** The number of Spot units to request. */
  spotTargetCapacity?: number;
  /** The default target capacity type. */
  defaultTargetCapacityType?: DefaultTargetCapacityType;
  /**
   * The unit for the target capacity. You can specify this parameter only when using
   * attributed-based instance type selection. Default: units (the number of instances)
   */
  targetCapacityUnitType?: TargetCapacityUnitType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetCapacitySpecificationRequestSchema: Schema<TargetCapacitySpecificationRequest> =
  s.object<TargetCapacitySpecificationRequest>(
    {
      totalTargetCapacity: s.int(),
      onDemandTargetCapacity: s.optional(s.int()),
      spotTargetCapacity: s.optional(s.int()),
      defaultTargetCapacityType: s.optional(s.lazy(() => defaultTargetCapacityTypeSchema)),
      targetCapacityUnitType: s.optional(s.lazy(() => targetCapacityUnitTypeSchema)),
      _keysMap: {
        totalTargetCapacity: "TotalTargetCapacity",
        onDemandTargetCapacity: "OnDemandTargetCapacity",
        spotTargetCapacity: "SpotTargetCapacity",
        defaultTargetCapacityType: "DefaultTargetCapacityType",
        targetCapacityUnitType: "TargetCapacityUnitType",
      },
    },
    { additionalProperties: s.json() },
  );
