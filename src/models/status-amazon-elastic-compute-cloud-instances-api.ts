import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status. */
export const StatusAmazonElasticComputeCloudInstancesApi = {
  Ok: "ok",
  Impaired: "impaired",
  InsufficientData: "insufficient-data",
  NotApplicable: "not-applicable",
  Initializing: "initializing",
} as const;
export type StatusAmazonElasticComputeCloudInstancesApi =
  | (typeof StatusAmazonElasticComputeCloudInstancesApi)[keyof typeof StatusAmazonElasticComputeCloudInstancesApi]
  | (string & {});

export const statusAmazonElasticComputeCloudInstancesApiSchema: EnumSchema<StatusAmazonElasticComputeCloudInstancesApi> =
  s.enumOf<StatusAmazonElasticComputeCloudInstancesApi>(StatusAmazonElasticComputeCloudInstancesApi);
