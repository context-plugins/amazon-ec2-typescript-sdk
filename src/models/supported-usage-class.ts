import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedUsageClass = {
  Spot: "spot",
  OnDemand: "on-demand",
  CapacityBlock: "capacity-block",
} as const;
export type SupportedUsageClass =
  | (typeof SupportedUsageClass)[keyof typeof SupportedUsageClass]
  | (string & {});

export const supportedUsageClassSchema: EnumSchema<SupportedUsageClass> =
  s.enumOf<SupportedUsageClass>(SupportedUsageClass);
