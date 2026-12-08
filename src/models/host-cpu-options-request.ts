import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  amdSevSnpAmazonElasticComputeCloudOperationsApiSchema,
  type AmdSevSnpAmazonElasticComputeCloudOperationsApi,
} from "./amd-sev-snp-amazon-elastic-compute-cloud-operations-api.js";

export type HostCpuOptionsRequest = {
  /**
   * Specifies whether AMD Secure Encrypted Virtualization-Secure Nested Paging (AMD SEV-SNP) is
   * enabled or disabled for the Dedicated Host. If you don't specify a value, AMD SEV-SNP is
   * disabled.
   */
  amdSevSnp?: AmdSevSnpAmazonElasticComputeCloudOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostCpuOptionsRequestSchema: Schema<HostCpuOptionsRequest> = s.object<HostCpuOptionsRequest>(
  {
    amdSevSnp: s.optional(s.lazy(() => amdSevSnpAmazonElasticComputeCloudOperationsApiSchema)),
    _keysMap: {
      amdSevSnp: "AmdSevSnp",
    },
  },
  { additionalProperties: s.json() },
);
