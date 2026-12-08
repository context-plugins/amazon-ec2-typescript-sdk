import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The required public endorsement key format. Specify der for a DER-encoded public key that is
 * compatible with OpenSSL. Specify tpmt for a TPM 2.0 format that is compatible with tpm2-tools.
 * The returned key is base64 encoded.
 */
export const KeyFormatAmazonElasticComputeCloudOperationsApi = {
  Der: "der",
  Tpmt: "tpmt",
} as const;
export type KeyFormatAmazonElasticComputeCloudOperationsApi =
  | (typeof KeyFormatAmazonElasticComputeCloudOperationsApi)[keyof typeof KeyFormatAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const keyFormatAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<KeyFormatAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<KeyFormatAmazonElasticComputeCloudOperationsApi>(KeyFormatAmazonElasticComputeCloudOperationsApi);
