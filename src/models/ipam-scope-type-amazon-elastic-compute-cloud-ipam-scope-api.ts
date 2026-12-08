import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the scope. */
export const IpamScopeTypeAmazonElasticComputeCloudIpamScopeApi = {
  Public: "public",
  Private: "private",
} as const;
export type IpamScopeTypeAmazonElasticComputeCloudIpamScopeApi =
  | (typeof IpamScopeTypeAmazonElasticComputeCloudIpamScopeApi)[keyof typeof IpamScopeTypeAmazonElasticComputeCloudIpamScopeApi]
  | (string & {});

export const ipamScopeTypeAmazonElasticComputeCloudIpamScopeApiSchema: EnumSchema<IpamScopeTypeAmazonElasticComputeCloudIpamScopeApi> =
  s.enumOf<IpamScopeTypeAmazonElasticComputeCloudIpamScopeApi>(
    IpamScopeTypeAmazonElasticComputeCloudIpamScopeApi,
  );
