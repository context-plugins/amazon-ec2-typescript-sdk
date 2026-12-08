import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamPoolAllocationAmazonElasticComputeCloudOperationsApiSchema,
  type IpamPoolAllocationAmazonElasticComputeCloudOperationsApi,
} from "./ipam-pool-allocation-amazon-elastic-compute-cloud-operations-api.js";

export type AllocateIpamPoolCidrResult = {
  ipamPoolAllocation?: IpamPoolAllocationAmazonElasticComputeCloudOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allocateIpamPoolCidrResultSchema: Schema<AllocateIpamPoolCidrResult> =
  s.object<AllocateIpamPoolCidrResult>(
    {
      ipamPoolAllocation: s.optional(
        s.lazy(() => ipamPoolAllocationAmazonElasticComputeCloudOperationsApiSchema),
      ),
      _keysMap: {
        ipamPoolAllocation: "IpamPoolAllocation",
      },
    },
    { additionalProperties: s.json() },
  );
