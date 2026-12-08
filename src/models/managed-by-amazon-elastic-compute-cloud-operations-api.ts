import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The entity that manages the account-level VPC Encryption Control configuration. */
export const ManagedByAmazonElasticComputeCloudOperationsApi = {
  Account: "account",
  DeclarativePolicy: "declarative-policy",
} as const;
export type ManagedByAmazonElasticComputeCloudOperationsApi =
  | (typeof ManagedByAmazonElasticComputeCloudOperationsApi)[keyof typeof ManagedByAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const managedByAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<ManagedByAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<ManagedByAmazonElasticComputeCloudOperationsApi>(ManagedByAmazonElasticComputeCloudOperationsApi);
