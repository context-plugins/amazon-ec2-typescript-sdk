import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vpcAmazonElasticComputeCloudVpcApiSchema,
  type VpcAmazonElasticComputeCloudVpcApi,
} from "./vpc-amazon-elastic-compute-cloud-vpc-api.js";

export type DescribeVpcsResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Information about the VPCs. */
  vpcs?: VpcAmazonElasticComputeCloudVpcApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcsResultSchema: Schema<DescribeVpcsResult> = s.object<DescribeVpcsResult>(
  {
    nextToken: s.optional(s.string()),
    vpcs: s.optional(s.array(s.lazy(() => vpcAmazonElasticComputeCloudVpcApiSchema))),
    _keysMap: {
      nextToken: "NextToken",
      vpcs: "Vpcs",
    },
  },
  { additionalProperties: s.json() },
);
