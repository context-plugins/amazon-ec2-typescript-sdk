import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether an instance stops or terminates when you initiate shutdown from the instance
 * (using the operating system command for system shutdown). Default: stop
 */
export const InstanceInitiatedShutdownBehaviorVariantTfjxcl = {
  Stop: "stop",
  Terminate: "terminate",
} as const;
export type InstanceInitiatedShutdownBehaviorVariantTfjxcl =
  | (typeof InstanceInitiatedShutdownBehaviorVariantTfjxcl)[keyof typeof InstanceInitiatedShutdownBehaviorVariantTfjxcl]
  | (string & {});

export const instanceInitiatedShutdownBehaviorVariantTfjxclSchema: EnumSchema<InstanceInitiatedShutdownBehaviorVariantTfjxcl> =
  s.enumOf<InstanceInitiatedShutdownBehaviorVariantTfjxcl>(InstanceInitiatedShutdownBehaviorVariantTfjxcl);
