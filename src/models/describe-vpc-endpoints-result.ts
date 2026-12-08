import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcEndpointSchema, type VpcEndpoint } from "./vpc-endpoint.js";

export type DescribeVpcEndpointsResult = {
  /** Information about the VPC endpoints. */
  vpcEndpoints?: VpcEndpoint[];
  /**
   * The token to use when requesting the next set of items. If there are no additional items to
   * return, the string is empty.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcEndpointsResultSchema: Schema<DescribeVpcEndpointsResult> =
  s.object<DescribeVpcEndpointsResult>(
    {
      vpcEndpoints: s.optional(s.array(s.lazy(() => vpcEndpointSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        vpcEndpoints: "VpcEndpoints",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
