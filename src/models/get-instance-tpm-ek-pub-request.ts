import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  keyFormatAmazonElasticComputeCloudOperationsApiSchema,
  type KeyFormatAmazonElasticComputeCloudOperationsApi,
} from "./key-format-amazon-elastic-compute-cloud-operations-api.js";
import {
  keyTypeAmazonElasticComputeCloudOperationsApiSchema,
  type KeyTypeAmazonElasticComputeCloudOperationsApi,
} from "./key-type-amazon-elastic-compute-cloud-operations-api.js";

export type GetInstanceTpmEkPubRequest = {
  /** The ID of the instance for which to get the public endorsement key. */
  instanceId: string;
  /** The required public endorsement key type. */
  keyType: KeyTypeAmazonElasticComputeCloudOperationsApi;
  /**
   * The required public endorsement key format. Specify der for a DER-encoded public key that is
   * compatible with OpenSSL. Specify tpmt for a TPM 2.0 format that is compatible with tpm2-tools.
   * The returned key is base64 encoded.
   */
  keyFormat: KeyFormatAmazonElasticComputeCloudOperationsApi;
  /**
   * Specify this parameter to verify whether the request will succeed, without actually making the
   * request. If the request will succeed, the response is DryRunOperation. Otherwise, the response
   * is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceTpmEkPubRequestSchema: Schema<GetInstanceTpmEkPubRequest> =
  s.object<GetInstanceTpmEkPubRequest>(
    {
      instanceId: s.string(),
      keyType: keyTypeAmazonElasticComputeCloudOperationsApiSchema,
      keyFormat: keyFormatAmazonElasticComputeCloudOperationsApiSchema,
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        instanceId: "InstanceId",
        keyType: "KeyType",
        keyFormat: "KeyFormat",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
