import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The unit for CapacityAmount. */
export const CapacityUnit = {
  Vcpus: "vcpus",
  Instances: "instances",
} as const;
export type CapacityUnit = (typeof CapacityUnit)[keyof typeof CapacityUnit] | (string & {});

export const capacityUnitSchema: EnumSchema<CapacityUnit> = s.enumOf<CapacityUnit>(CapacityUnit);
