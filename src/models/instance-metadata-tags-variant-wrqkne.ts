import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set to enabled to allow access to instance tags from the instance metadata. Set to disabled to
 * turn off access to instance tags from the instance metadata. For more information, see View tags
 * for your EC2 instances using instance metadata.
 */
export const InstanceMetadataTagsVariantWrqkne = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type InstanceMetadataTagsVariantWrqkne =
  | (typeof InstanceMetadataTagsVariantWrqkne)[keyof typeof InstanceMetadataTagsVariantWrqkne]
  | (string & {});

export const instanceMetadataTagsVariantWrqkneSchema: EnumSchema<InstanceMetadataTagsVariantWrqkne> =
  s.enumOf<InstanceMetadataTagsVariantWrqkne>(InstanceMetadataTagsVariantWrqkne);
