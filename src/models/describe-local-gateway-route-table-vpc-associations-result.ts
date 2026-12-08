import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  localGatewayRouteTableVpcAssociationSchema,
  type LocalGatewayRouteTableVpcAssociation,
} from "./local-gateway-route-table-vpc-association.js";

export type DescribeLocalGatewayRouteTableVpcAssociationsResult = {
  /** Information about the associations. */
  localGatewayRouteTableVpcAssociations?: LocalGatewayRouteTableVpcAssociation[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLocalGatewayRouteTableVpcAssociationsResultSchema: Schema<DescribeLocalGatewayRouteTableVpcAssociationsResult> =
  s.object<DescribeLocalGatewayRouteTableVpcAssociationsResult>(
    {
      localGatewayRouteTableVpcAssociations: s.optional(
        s.array(s.lazy(() => localGatewayRouteTableVpcAssociationSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        localGatewayRouteTableVpcAssociations: "LocalGatewayRouteTableVpcAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
