import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set to enabled to allow access to instance tags from the instance metadata. Set to disabled to
 * turn off access to instance tags from the instance metadata. For more information, see View tags
 * for your EC2 instances using instance metadata. Default: disabled
 */
export const InstanceMetadataTagsLaunchTemplateInstanceMetadataOptions = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type InstanceMetadataTagsLaunchTemplateInstanceMetadataOptions =
  | (typeof InstanceMetadataTagsLaunchTemplateInstanceMetadataOptions)[keyof typeof InstanceMetadataTagsLaunchTemplateInstanceMetadataOptions]
  | (string & {});

export const instanceMetadataTagsLaunchTemplateInstanceMetadataOptionsSchema: EnumSchema<InstanceMetadataTagsLaunchTemplateInstanceMetadataOptions> =
  s.enumOf<InstanceMetadataTagsLaunchTemplateInstanceMetadataOptions>(
    InstanceMetadataTagsLaunchTemplateInstanceMetadataOptions,
  );
