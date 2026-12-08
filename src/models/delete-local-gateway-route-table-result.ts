import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { localGatewayRouteTableSchema, type LocalGatewayRouteTable } from "./local-gateway-route-table.js";

export type DeleteLocalGatewayRouteTableResult = {
  localGatewayRouteTable?: LocalGatewayRouteTable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLocalGatewayRouteTableResultSchema: Schema<DeleteLocalGatewayRouteTableResult> =
  s.object<DeleteLocalGatewayRouteTableResult>(
    {
      localGatewayRouteTable: s.optional(s.lazy(() => localGatewayRouteTableSchema)),
      _keysMap: {
        localGatewayRouteTable: "LocalGatewayRouteTable",
      },
    },
    { additionalProperties: s.json() },
  );
