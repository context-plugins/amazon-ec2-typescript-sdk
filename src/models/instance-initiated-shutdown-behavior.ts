import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether an instance stops or terminates when you initiate shutdown from the instance
 * (using the operating system command for system shutdown).
 */
export const InstanceInitiatedShutdownBehavior = {
  Stop: "stop",
  Terminate: "terminate",
} as const;
export type InstanceInitiatedShutdownBehavior =
  | (typeof InstanceInitiatedShutdownBehavior)[keyof typeof InstanceInitiatedShutdownBehavior]
  | (string & {});

export const instanceInitiatedShutdownBehaviorSchema: EnumSchema<InstanceInitiatedShutdownBehavior> =
  s.enumOf<InstanceInitiatedShutdownBehavior>(InstanceInitiatedShutdownBehavior);
