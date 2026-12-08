import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The unit for the target capacity. You can specify this parameter only when using attribute-based
 * instance type selection. Default: units (the number of instances)
 */
export const TargetCapacityUnitTypeSpotFleetRequestConfigData = {
  Vcpu: "vcpu",
  MemoryMib: "memory-mib",
  Units: "units",
} as const;
export type TargetCapacityUnitTypeSpotFleetRequestConfigData =
  | (typeof TargetCapacityUnitTypeSpotFleetRequestConfigData)[keyof typeof TargetCapacityUnitTypeSpotFleetRequestConfigData]
  | (string & {});

export const targetCapacityUnitTypeSpotFleetRequestConfigDataSchema: EnumSchema<TargetCapacityUnitTypeSpotFleetRequestConfigData> =
  s.enumOf<TargetCapacityUnitTypeSpotFleetRequestConfigData>(
    TargetCapacityUnitTypeSpotFleetRequestConfigData,
  );
