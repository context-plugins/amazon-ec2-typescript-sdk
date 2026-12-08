import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcPeeringConnectionSchema, type VpcPeeringConnection } from "./vpc-peering-connection.js";

export type DescribeVpcPeeringConnectionsResult = {
  /** Information about the VPC peering connections. */
  vpcPeeringConnections?: VpcPeeringConnection[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcPeeringConnectionsResultSchema: Schema<DescribeVpcPeeringConnectionsResult> =
  s.object<DescribeVpcPeeringConnectionsResult>(
    {
      vpcPeeringConnections: s.optional(s.array(s.lazy(() => vpcPeeringConnectionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        vpcPeeringConnections: "VpcPeeringConnections",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
