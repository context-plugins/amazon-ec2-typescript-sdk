import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to enable the instance for AMD SEV-SNP. AMD SEV-SNP is supported with M6a, R6a,
 * and C6a instance types only. For more information, see AMD SEV-SNP for Amazon EC2 instances.
 */
export const AmdSevSnpAmazonElasticComputeCloudLaunchTemplateVersionApi = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type AmdSevSnpAmazonElasticComputeCloudLaunchTemplateVersionApi =
  | (typeof AmdSevSnpAmazonElasticComputeCloudLaunchTemplateVersionApi)[keyof typeof AmdSevSnpAmazonElasticComputeCloudLaunchTemplateVersionApi]
  | (string & {});

export const amdSevSnpAmazonElasticComputeCloudLaunchTemplateVersionApiSchema: EnumSchema<AmdSevSnpAmazonElasticComputeCloudLaunchTemplateVersionApi> =
  s.enumOf<AmdSevSnpAmazonElasticComputeCloudLaunchTemplateVersionApi>(
    AmdSevSnpAmazonElasticComputeCloudLaunchTemplateVersionApi,
  );
