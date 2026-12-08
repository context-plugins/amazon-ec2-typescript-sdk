import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of external authority. */
export const TypeAmazonElasticComputeCloudIpamScopeApi = {
  Infoblox: "infoblox",
} as const;
export type TypeAmazonElasticComputeCloudIpamScopeApi =
  | (typeof TypeAmazonElasticComputeCloudIpamScopeApi)[keyof typeof TypeAmazonElasticComputeCloudIpamScopeApi]
  | (string & {});

export const typeAmazonElasticComputeCloudIpamScopeApiSchema: EnumSchema<TypeAmazonElasticComputeCloudIpamScopeApi> =
  s.enumOf<TypeAmazonElasticComputeCloudIpamScopeApi>(TypeAmazonElasticComputeCloudIpamScopeApi);
