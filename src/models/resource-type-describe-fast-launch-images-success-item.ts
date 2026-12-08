import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The resource type that Amazon EC2 uses for pre-provisioning the Windows AMI. Supported values
 * include: snapshot.
 */
export const ResourceTypeDescribeFastLaunchImagesSuccessItem = {
  Snapshot: "snapshot",
} as const;
export type ResourceTypeDescribeFastLaunchImagesSuccessItem =
  | (typeof ResourceTypeDescribeFastLaunchImagesSuccessItem)[keyof typeof ResourceTypeDescribeFastLaunchImagesSuccessItem]
  | (string & {});

export const resourceTypeDescribeFastLaunchImagesSuccessItemSchema: EnumSchema<ResourceTypeDescribeFastLaunchImagesSuccessItem> =
  s.enumOf<ResourceTypeDescribeFastLaunchImagesSuccessItem>(ResourceTypeDescribeFastLaunchImagesSuccessItem);
