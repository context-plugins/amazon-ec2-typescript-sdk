import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The behavior when a Spot Instance is interrupted. The default is terminate. */
export const InstanceInterruptionBehaviorVariantIkysgy = {
  Hibernate: "hibernate",
  Stop: "stop",
  Terminate: "terminate",
} as const;
export type InstanceInterruptionBehaviorVariantIkysgy =
  | (typeof InstanceInterruptionBehaviorVariantIkysgy)[keyof typeof InstanceInterruptionBehaviorVariantIkysgy]
  | (string & {});

export const instanceInterruptionBehaviorVariantIkysgySchema: EnumSchema<InstanceInterruptionBehaviorVariantIkysgy> =
  s.enumOf<InstanceInterruptionBehaviorVariantIkysgy>(InstanceInterruptionBehaviorVariantIkysgy);
