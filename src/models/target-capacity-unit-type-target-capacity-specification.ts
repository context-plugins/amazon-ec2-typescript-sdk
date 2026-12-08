import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The unit for the target capacity. */
export const TargetCapacityUnitTypeTargetCapacitySpecification = {
  Vcpu: "vcpu",
  MemoryMib: "memory-mib",
  Units: "units",
} as const;
export type TargetCapacityUnitTypeTargetCapacitySpecification =
  | (typeof TargetCapacityUnitTypeTargetCapacitySpecification)[keyof typeof TargetCapacityUnitTypeTargetCapacitySpecification]
  | (string & {});

export const targetCapacityUnitTypeTargetCapacitySpecificationSchema: EnumSchema<TargetCapacityUnitTypeTargetCapacitySpecification> =
  s.enumOf<TargetCapacityUnitTypeTargetCapacitySpecification>(
    TargetCapacityUnitTypeTargetCapacitySpecification,
  );
