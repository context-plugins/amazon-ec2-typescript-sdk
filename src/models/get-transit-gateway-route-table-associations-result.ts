import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayRouteTableAssociationSchema,
  type TransitGatewayRouteTableAssociation,
} from "./transit-gateway-route-table-association.js";

export type GetTransitGatewayRouteTableAssociationsResult = {
  /** Information about the associations. */
  associations?: TransitGatewayRouteTableAssociation[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTransitGatewayRouteTableAssociationsResultSchema: Schema<GetTransitGatewayRouteTableAssociationsResult> =
  s.object<GetTransitGatewayRouteTableAssociationsResult>(
    {
      associations: s.optional(s.array(s.lazy(() => transitGatewayRouteTableAssociationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        associations: "Associations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
