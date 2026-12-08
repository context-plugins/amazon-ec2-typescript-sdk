import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current instance-level application status. This status is derived from application status
 * checks with Aggregation set to included. Possible values: ok – All included checks passed.
 * impaired – At least one included check failed. initializing – At least one included check is
 * initializing, and no included check is impaired. insufficient-data – At least one included check
 * has insufficient data, and no included check is impaired or initializing. not-applicable – No
 * checks with Aggregation set to included apply to the instance. suppressed – Application status
 * reporting is suppressed for the inst
 */
export const StatusAmazonElasticComputeCloudOperationsApi = {
  Ok: "ok",
  Impaired: "impaired",
  Initializing: "initializing",
  InsufficientData: "insufficient-data",
  NotApplicable: "not-applicable",
  Suppressed: "suppressed",
} as const;
export type StatusAmazonElasticComputeCloudOperationsApi =
  | (typeof StatusAmazonElasticComputeCloudOperationsApi)[keyof typeof StatusAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const statusAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<StatusAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<StatusAmazonElasticComputeCloudOperationsApi>(StatusAmazonElasticComputeCloudOperationsApi);
