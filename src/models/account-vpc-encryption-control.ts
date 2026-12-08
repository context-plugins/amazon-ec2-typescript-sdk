import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountVpcEncryptionControlExclusionsSchema,
  type AccountVpcEncryptionControlExclusions,
} from "./account-vpc-encryption-control-exclusions.js";
import {
  managedByAmazonElasticComputeCloudOperationsApiSchema,
  type ManagedByAmazonElasticComputeCloudOperationsApi,
} from "./managed-by-amazon-elastic-compute-cloud-operations-api.js";
import {
  modeAmazonElasticComputeCloudOperationsApiSchema,
  type ModeAmazonElasticComputeCloudOperationsApi,
} from "./mode-amazon-elastic-compute-cloud-operations-api.js";
import {
  stateAmazonElasticComputeCloudOperationsApiSchema,
  type StateAmazonElasticComputeCloudOperationsApi,
} from "./state-amazon-elastic-compute-cloud-operations-api.js";

export type AccountVpcEncryptionControl = {
  /** The current state of the account-level VPC Encryption Control configuration. */
  state?: StateAmazonElasticComputeCloudOperationsApi;
  /** The encryption mode for the account-level VPC Encryption Control configuration. */
  mode?: ModeAmazonElasticComputeCloudOperationsApi;
  exclusions?: AccountVpcEncryptionControlExclusions;
  /** The entity that manages the account-level VPC Encryption Control configuration. */
  managedBy?: ManagedByAmazonElasticComputeCloudOperationsApi;
  /**
   * The date and time when the account-level VPC Encryption Control configuration was last updated.
   */
  lastUpdateTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountVpcEncryptionControlSchema: Schema<AccountVpcEncryptionControl> =
  s.object<AccountVpcEncryptionControl>(
    {
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudOperationsApiSchema)),
      mode: s.optional(s.lazy(() => modeAmazonElasticComputeCloudOperationsApiSchema)),
      exclusions: s.optional(s.lazy(() => accountVpcEncryptionControlExclusionsSchema)),
      managedBy: s.optional(s.lazy(() => managedByAmazonElasticComputeCloudOperationsApiSchema)),
      lastUpdateTimestamp: s.optional(s.dateTime()),
      _keysMap: {
        state: "State",
        mode: "Mode",
        exclusions: "Exclusions",
        managedBy: "ManagedBy",
        lastUpdateTimestamp: "LastUpdateTimestamp",
      },
    },
    { additionalProperties: s.json() },
  );
