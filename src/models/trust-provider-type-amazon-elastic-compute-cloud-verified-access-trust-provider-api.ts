import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of Verified Access trust provider. */
export const TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessTrustProviderApi = {
  User: "user",
  Device: "device",
} as const;
export type TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessTrustProviderApi =
  | (typeof TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessTrustProviderApi)[keyof typeof TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessTrustProviderApi]
  | (string & {});

export const trustProviderTypeAmazonElasticComputeCloudVerifiedAccessTrustProviderApiSchema: EnumSchema<TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessTrustProviderApi> =
  s.enumOf<TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessTrustProviderApi>(
    TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessTrustProviderApi,
  );
