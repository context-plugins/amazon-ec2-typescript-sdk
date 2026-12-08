import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { localGatewayRouteTableSchema, type LocalGatewayRouteTable } from "./local-gateway-route-table.js";

export type CreateLocalGatewayRouteTableResult = {
  localGatewayRouteTable?: LocalGatewayRouteTable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLocalGatewayRouteTableResultSchema: Schema<CreateLocalGatewayRouteTableResult> =
  s.object<CreateLocalGatewayRouteTableResult>(
    {
      localGatewayRouteTable: s.optional(s.lazy(() => localGatewayRouteTableSchema)),
      _keysMap: {
        localGatewayRouteTable: "LocalGatewayRouteTable",
      },
    },
    { additionalProperties: s.json() },
  );
