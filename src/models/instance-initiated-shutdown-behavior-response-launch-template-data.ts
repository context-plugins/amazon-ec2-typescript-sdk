import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether an instance stops or terminates when you initiate shutdown from the instance
 * (using the operating system command for system shutdown).
 */
export const InstanceInitiatedShutdownBehaviorResponseLaunchTemplateData = {
  Stop: "stop",
  Terminate: "terminate",
} as const;
export type InstanceInitiatedShutdownBehaviorResponseLaunchTemplateData =
  | (typeof InstanceInitiatedShutdownBehaviorResponseLaunchTemplateData)[keyof typeof InstanceInitiatedShutdownBehaviorResponseLaunchTemplateData]
  | (string & {});

export const instanceInitiatedShutdownBehaviorResponseLaunchTemplateDataSchema: EnumSchema<InstanceInitiatedShutdownBehaviorResponseLaunchTemplateData> =
  s.enumOf<InstanceInitiatedShutdownBehaviorResponseLaunchTemplateData>(
    InstanceInitiatedShutdownBehaviorResponseLaunchTemplateData,
  );
