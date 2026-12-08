import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The pre-provisioning resource type that must be cleaned after turning off Windows fast launch for
 * the Windows AMI. Supported values include: snapshot.
 */
export const ResourceTypeDisableFastLaunchResult = {
  Snapshot: "snapshot",
} as const;
export type ResourceTypeDisableFastLaunchResult =
  | (typeof ResourceTypeDisableFastLaunchResult)[keyof typeof ResourceTypeDisableFastLaunchResult]
  | (string & {});

export const resourceTypeDisableFastLaunchResultSchema: EnumSchema<ResourceTypeDisableFastLaunchResult> =
  s.enumOf<ResourceTypeDisableFastLaunchResult>(ResourceTypeDisableFastLaunchResult);
