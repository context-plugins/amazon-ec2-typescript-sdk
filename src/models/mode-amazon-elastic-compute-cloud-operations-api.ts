import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The encryption mode for the account-level VPC Encryption Control configuration. */
export const ModeAmazonElasticComputeCloudOperationsApi = {
  Unmanaged: "unmanaged",
  AttemptMonitor: "attempt-monitor",
  AttemptEnforce: "attempt-enforce",
} as const;
export type ModeAmazonElasticComputeCloudOperationsApi =
  | (typeof ModeAmazonElasticComputeCloudOperationsApi)[keyof typeof ModeAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const modeAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<ModeAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<ModeAmazonElasticComputeCloudOperationsApi>(ModeAmazonElasticComputeCloudOperationsApi);
