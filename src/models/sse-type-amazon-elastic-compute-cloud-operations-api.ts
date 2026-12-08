import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** This parameter is not returned by CreateVolume. Reserved for future use. */
export const SseTypeAmazonElasticComputeCloudOperationsApi = {
  SseEbs: "sse-ebs",
  SseKms: "sse-kms",
  None: "none",
} as const;
export type SseTypeAmazonElasticComputeCloudOperationsApi =
  | (typeof SseTypeAmazonElasticComputeCloudOperationsApi)[keyof typeof SseTypeAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const sseTypeAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<SseTypeAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<SseTypeAmazonElasticComputeCloudOperationsApi>(SseTypeAmazonElasticComputeCloudOperationsApi);
