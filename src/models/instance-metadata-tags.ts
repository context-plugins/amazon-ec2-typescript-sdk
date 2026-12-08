import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether access to instance tags from the instance metadata is enabled or disabled. For
 * more information, see View tags for your EC2 instances using instance metadata.
 */
export const InstanceMetadataTags = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type InstanceMetadataTags =
  | (typeof InstanceMetadataTags)[keyof typeof InstanceMetadataTags]
  | (string & {});

export const instanceMetadataTagsSchema: EnumSchema<InstanceMetadataTags> =
  s.enumOf<InstanceMetadataTags>(InstanceMetadataTags);
