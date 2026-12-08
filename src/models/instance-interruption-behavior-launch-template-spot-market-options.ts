import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The behavior when a Spot Instance is interrupted. */
export const InstanceInterruptionBehaviorLaunchTemplateSpotMarketOptions = {
  Hibernate: "hibernate",
  Stop: "stop",
  Terminate: "terminate",
} as const;
export type InstanceInterruptionBehaviorLaunchTemplateSpotMarketOptions =
  | (typeof InstanceInterruptionBehaviorLaunchTemplateSpotMarketOptions)[keyof typeof InstanceInterruptionBehaviorLaunchTemplateSpotMarketOptions]
  | (string & {});

export const instanceInterruptionBehaviorLaunchTemplateSpotMarketOptionsSchema: EnumSchema<InstanceInterruptionBehaviorLaunchTemplateSpotMarketOptions> =
  s.enumOf<InstanceInterruptionBehaviorLaunchTemplateSpotMarketOptions>(
    InstanceInterruptionBehaviorLaunchTemplateSpotMarketOptions,
  );
