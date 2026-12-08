import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether access to instance tags from the instance metadata is enabled or disabled. For
 * more information, see View tags for your EC2 instances using instance metadata in the Amazon EC2
 * User Guide.
 */
export const InstanceMetadataTagsAmazonElasticComputeCloudOperationsApi = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type InstanceMetadataTagsAmazonElasticComputeCloudOperationsApi =
  | (typeof InstanceMetadataTagsAmazonElasticComputeCloudOperationsApi)[keyof typeof InstanceMetadataTagsAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const instanceMetadataTagsAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<InstanceMetadataTagsAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<InstanceMetadataTagsAmazonElasticComputeCloudOperationsApi>(
    InstanceMetadataTagsAmazonElasticComputeCloudOperationsApi,
  );
