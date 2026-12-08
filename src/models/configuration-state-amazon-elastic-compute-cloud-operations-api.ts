import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the service link virtual interface. */
export const ConfigurationStateAmazonElasticComputeCloudOperationsApi = {
  Pending: "pending",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type ConfigurationStateAmazonElasticComputeCloudOperationsApi =
  | (typeof ConfigurationStateAmazonElasticComputeCloudOperationsApi)[keyof typeof ConfigurationStateAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const configurationStateAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<ConfigurationStateAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<ConfigurationStateAmazonElasticComputeCloudOperationsApi>(
    ConfigurationStateAmazonElasticComputeCloudOperationsApi,
  );
