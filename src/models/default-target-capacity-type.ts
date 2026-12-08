import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The default target capacity type. */
export const DefaultTargetCapacityType = {
  Spot: "spot",
  OnDemand: "on-demand",
  CapacityBlock: "capacity-block",
  ReservedCapacity: "reserved-capacity",
} as const;
export type DefaultTargetCapacityType =
  | (typeof DefaultTargetCapacityType)[keyof typeof DefaultTargetCapacityType]
  | (string & {});

export const defaultTargetCapacityTypeSchema: EnumSchema<DefaultTargetCapacityType> =
  s.enumOf<DefaultTargetCapacityType>(DefaultTargetCapacityType);
