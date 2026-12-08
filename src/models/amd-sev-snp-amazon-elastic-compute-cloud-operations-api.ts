import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether AMD Secure Encrypted Virtualization-Secure Nested Paging (AMD SEV-SNP) is
 * enabled or disabled for the Dedicated Host. If you don't specify a value, AMD SEV-SNP is
 * disabled.
 */
export const AmdSevSnpAmazonElasticComputeCloudOperationsApi = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type AmdSevSnpAmazonElasticComputeCloudOperationsApi =
  | (typeof AmdSevSnpAmazonElasticComputeCloudOperationsApi)[keyof typeof AmdSevSnpAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const amdSevSnpAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<AmdSevSnpAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<AmdSevSnpAmazonElasticComputeCloudOperationsApi>(AmdSevSnpAmazonElasticComputeCloudOperationsApi);
