import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The instance family. */
export const InstanceFamily = {
  T2: "t2",
  T3: "t3",
  T3A: "t3a",
  T4G: "t4g",
  T8I: "t8i",
} as const;
export type InstanceFamily = (typeof InstanceFamily)[keyof typeof InstanceFamily] | (string & {});

export const instanceFamilySchema: EnumSchema<InstanceFamily> = s.enumOf<InstanceFamily>(InstanceFamily);
