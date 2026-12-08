import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables or disables access to an instance's tags from the instance metadata. For more
 * information, see View tags for your EC2 instances using instance metadata in the Amazon EC2 User
 * Guide.
 */
export const InstanceMetadataTagsNopreference = {
  Disabled: "disabled",
  Enabled: "enabled",
  NoPreference: "no-preference",
} as const;
export type InstanceMetadataTagsNopreference =
  | (typeof InstanceMetadataTagsNopreference)[keyof typeof InstanceMetadataTagsNopreference]
  | (string & {});

export const instanceMetadataTagsNopreferenceSchema: EnumSchema<InstanceMetadataTagsNopreference> =
  s.enumOf<InstanceMetadataTagsNopreference>(InstanceMetadataTagsNopreference);
