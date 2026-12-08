import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The behavior when a Spot Instance is interrupted. Default: terminate */
export const InstanceInterruptionBehavior = {
  Hibernate: "hibernate",
  Stop: "stop",
  Terminate: "terminate",
} as const;
export type InstanceInterruptionBehavior =
  | (typeof InstanceInterruptionBehavior)[keyof typeof InstanceInterruptionBehavior]
  | (string & {});

export const instanceInterruptionBehaviorSchema: EnumSchema<InstanceInterruptionBehavior> =
  s.enumOf<InstanceInterruptionBehavior>(InstanceInterruptionBehavior);
