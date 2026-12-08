import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The unit for the target capacity. You can specify this parameter only when using attributed-based
 * instance type selection. Default: units (the number of instances)
 */
export const TargetCapacityUnitType = {
  Vcpu: "vcpu",
  MemoryMib: "memory-mib",
  Units: "units",
} as const;
export type TargetCapacityUnitType =
  | (typeof TargetCapacityUnitType)[keyof typeof TargetCapacityUnitType]
  | (string & {});

export const targetCapacityUnitTypeSchema: EnumSchema<TargetCapacityUnitType> =
  s.enumOf<TargetCapacityUnitType>(TargetCapacityUnitType);
