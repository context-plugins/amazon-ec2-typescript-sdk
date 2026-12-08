import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transitGatewayConnectSchema, type TransitGatewayConnect } from "./transit-gateway-connect.js";

export type CreateTransitGatewayConnectResult = {
  transitGatewayConnect?: TransitGatewayConnect;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayConnectResultSchema: Schema<CreateTransitGatewayConnectResult> =
  s.object<CreateTransitGatewayConnectResult>(
    {
      transitGatewayConnect: s.optional(s.lazy(() => transitGatewayConnectSchema)),
      _keysMap: {
        transitGatewayConnect: "TransitGatewayConnect",
      },
    },
    { additionalProperties: s.json() },
  );
