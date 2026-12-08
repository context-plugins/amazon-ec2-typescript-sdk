import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The required public endorsement key type. */
export const KeyTypeAmazonElasticComputeCloudOperationsApi = {
  Rsa2048: "rsa-2048",
  EccSecP384: "ecc-sec-p384",
} as const;
export type KeyTypeAmazonElasticComputeCloudOperationsApi =
  | (typeof KeyTypeAmazonElasticComputeCloudOperationsApi)[keyof typeof KeyTypeAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const keyTypeAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<KeyTypeAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<KeyTypeAmazonElasticComputeCloudOperationsApi>(KeyTypeAmazonElasticComputeCloudOperationsApi);
