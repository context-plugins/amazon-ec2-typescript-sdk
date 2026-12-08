import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayRouteTableSchema,
  type TransitGatewayRouteTable,
} from "./transit-gateway-route-table.js";

export type CreateTransitGatewayRouteTableResult = {
  transitGatewayRouteTable?: TransitGatewayRouteTable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayRouteTableResultSchema: Schema<CreateTransitGatewayRouteTableResult> =
  s.object<CreateTransitGatewayRouteTableResult>(
    {
      transitGatewayRouteTable: s.optional(s.lazy(() => transitGatewayRouteTableSchema)),
      _keysMap: {
        transitGatewayRouteTable: "TransitGatewayRouteTable",
      },
    },
    { additionalProperties: s.json() },
  );
