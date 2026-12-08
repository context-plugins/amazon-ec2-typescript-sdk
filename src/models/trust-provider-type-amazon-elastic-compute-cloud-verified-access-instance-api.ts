import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of trust provider (user- or device-based). */
export const TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessInstanceApi = {
  User: "user",
  Device: "device",
} as const;
export type TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessInstanceApi =
  | (typeof TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessInstanceApi)[keyof typeof TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessInstanceApi]
  | (string & {});

export const trustProviderTypeAmazonElasticComputeCloudVerifiedAccessInstanceApiSchema: EnumSchema<TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessInstanceApi> =
  s.enumOf<TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessInstanceApi>(
    TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessInstanceApi,
  );
