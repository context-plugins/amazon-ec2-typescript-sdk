import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  defaultTargetCapacityTypeSchema,
  type DefaultTargetCapacityType,
} from "./default-target-capacity-type.js";
import {
  targetCapacityUnitTypeTargetCapacitySpecificationSchema,
  type TargetCapacityUnitTypeTargetCapacitySpecification,
} from "./target-capacity-unit-type-target-capacity-specification.js";

export type TargetCapacitySpecification = {
  /** The number of units to request, filled the default target capacity type. */
  totalTargetCapacity?: number;
  /**
   * The number of On-Demand units to request. If you specify a target capacity for Spot units, you
   * cannot specify a target capacity for On-Demand units.
   */
  onDemandTargetCapacity?: number;
  /**
   * The maximum number of Spot units to launch. If you specify a target capacity for On-Demand
   * units, you cannot specify a target capacity for Spot units.
   */
  spotTargetCapacity?: number;
  /** The default target capacity type. */
  defaultTargetCapacityType?: DefaultTargetCapacityType;
  /** The unit for the target capacity. */
  targetCapacityUnitType?: TargetCapacityUnitTypeTargetCapacitySpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetCapacitySpecificationSchema: Schema<TargetCapacitySpecification> =
  s.object<TargetCapacitySpecification>(
    {
      totalTargetCapacity: s.optional(s.int()),
      onDemandTargetCapacity: s.optional(s.int()),
      spotTargetCapacity: s.optional(s.int()),
      defaultTargetCapacityType: s.optional(s.lazy(() => defaultTargetCapacityTypeSchema)),
      targetCapacityUnitType: s.optional(
        s.lazy(() => targetCapacityUnitTypeTargetCapacitySpecificationSchema),
      ),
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
