import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  localGatewayRouteTableVirtualInterfaceGroupAssociationSchema,
  type LocalGatewayRouteTableVirtualInterfaceGroupAssociation,
} from "./local-gateway-route-table-virtual-interface-group-association.js";

export type DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResult = {
  /** Information about the associations. */
  localGatewayRouteTableVirtualInterfaceGroupAssociations?: LocalGatewayRouteTableVirtualInterfaceGroupAssociation[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResultSchema: Schema<DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResult> =
  s.object<DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResult>(
    {
      localGatewayRouteTableVirtualInterfaceGroupAssociations: s.optional(
        s.array(s.lazy(() => localGatewayRouteTableVirtualInterfaceGroupAssociationSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        localGatewayRouteTableVirtualInterfaceGroupAssociations:
          "LocalGatewayRouteTableVirtualInterfaceGroupAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
