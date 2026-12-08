import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Token status. */
export const StatusAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi = {
  Valid: "valid",
  Expired: "expired",
} as const;
export type StatusAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi =
  | (typeof StatusAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi)[keyof typeof StatusAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi]
  | (string & {});

export const statusAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApiSchema: EnumSchema<StatusAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi> =
  s.enumOf<StatusAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi>(
    StatusAmazonElasticComputeCloudIpamExternalResourceVerificationTokenApi,
  );
