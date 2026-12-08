import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcEndpointConnectionSchema, type VpcEndpointConnection } from "./vpc-endpoint-connection.js";

export type DescribeVpcEndpointConnectionsResult = {
  /** Information about the VPC endpoint connections. */
  vpcEndpointConnections?: VpcEndpointConnection[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcEndpointConnectionsResultSchema: Schema<DescribeVpcEndpointConnectionsResult> =
  s.object<DescribeVpcEndpointConnectionsResult>(
    {
      vpcEndpointConnections: s.optional(s.array(s.lazy(() => vpcEndpointConnectionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        vpcEndpointConnections: "VpcEndpointConnections",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
