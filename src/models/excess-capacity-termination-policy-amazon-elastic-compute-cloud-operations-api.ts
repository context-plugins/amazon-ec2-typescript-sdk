import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether running instances should be terminated if you decrease the target capacity of
 * the Spot Fleet request below the current size of the Spot Fleet. Supported only for fleets of
 * type maintain.
 */
export const ExcessCapacityTerminationPolicyAmazonElasticComputeCloudOperationsApi = {
  NoTermination: "noTermination",
  Default: "default",
} as const;
export type ExcessCapacityTerminationPolicyAmazonElasticComputeCloudOperationsApi =
  | (typeof ExcessCapacityTerminationPolicyAmazonElasticComputeCloudOperationsApi)[keyof typeof ExcessCapacityTerminationPolicyAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const excessCapacityTerminationPolicyAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<ExcessCapacityTerminationPolicyAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<ExcessCapacityTerminationPolicyAmazonElasticComputeCloudOperationsApi>(
    ExcessCapacityTerminationPolicyAmazonElasticComputeCloudOperationsApi,
  );
