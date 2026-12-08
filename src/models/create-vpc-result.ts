import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vpcAmazonElasticComputeCloudVpcApiSchema,
  type VpcAmazonElasticComputeCloudVpcApi,
} from "./vpc-amazon-elastic-compute-cloud-vpc-api.js";

export type CreateVpcResult = {
  vpc?: VpcAmazonElasticComputeCloudVpcApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVpcResultSchema: Schema<CreateVpcResult> = s.object<CreateVpcResult>(
  {
    vpc: s.optional(s.lazy(() => vpcAmazonElasticComputeCloudVpcApiSchema)),
    _keysMap: {
      vpc: "Vpc",
    },
  },
  { additionalProperties: s.json() },
);
