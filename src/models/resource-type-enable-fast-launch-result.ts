import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource that was defined for pre-provisioning the AMI for Windows fast launch. */
export const ResourceTypeEnableFastLaunchResult = {
  Snapshot: "snapshot",
} as const;
export type ResourceTypeEnableFastLaunchResult =
  | (typeof ResourceTypeEnableFastLaunchResult)[keyof typeof ResourceTypeEnableFastLaunchResult]
  | (string & {});

export const resourceTypeEnableFastLaunchResultSchema: EnumSchema<ResourceTypeEnableFastLaunchResult> =
  s.enumOf<ResourceTypeEnableFastLaunchResult>(ResourceTypeEnableFastLaunchResult);
