import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayRouteTablePropagationSchema,
  type TransitGatewayRouteTablePropagation,
} from "./transit-gateway-route-table-propagation.js";

export type GetTransitGatewayRouteTablePropagationsResult = {
  /** Information about the route table propagations. */
  transitGatewayRouteTablePropagations?: TransitGatewayRouteTablePropagation[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTransitGatewayRouteTablePropagationsResultSchema: Schema<GetTransitGatewayRouteTablePropagationsResult> =
  s.object<GetTransitGatewayRouteTablePropagationsResult>(
    {
      transitGatewayRouteTablePropagations: s.optional(
        s.array(s.lazy(() => transitGatewayRouteTablePropagationSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayRouteTablePropagations: "TransitGatewayRouteTablePropagations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
