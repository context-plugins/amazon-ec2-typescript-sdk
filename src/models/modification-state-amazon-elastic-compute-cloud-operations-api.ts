import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current modification state. */
export const ModificationStateAmazonElasticComputeCloudOperationsApi = {
  Modifying: "modifying",
  Optimizing: "optimizing",
  Completed: "completed",
  Failed: "failed",
} as const;
export type ModificationStateAmazonElasticComputeCloudOperationsApi =
  | (typeof ModificationStateAmazonElasticComputeCloudOperationsApi)[keyof typeof ModificationStateAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const modificationStateAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<ModificationStateAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<ModificationStateAmazonElasticComputeCloudOperationsApi>(
    ModificationStateAmazonElasticComputeCloudOperationsApi,
  );
