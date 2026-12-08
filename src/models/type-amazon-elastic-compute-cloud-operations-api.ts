import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of disk. */
export const TypeAmazonElasticComputeCloudOperationsApi = {
  Hdd: "hdd",
  Ssd: "ssd",
} as const;
export type TypeAmazonElasticComputeCloudOperationsApi =
  | (typeof TypeAmazonElasticComputeCloudOperationsApi)[keyof typeof TypeAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const typeAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<TypeAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<TypeAmazonElasticComputeCloudOperationsApi>(TypeAmazonElasticComputeCloudOperationsApi);
