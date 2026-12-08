import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayConnectPeerSchema,
  type TransitGatewayConnectPeer,
} from "./transit-gateway-connect-peer.js";

export type CreateTransitGatewayConnectPeerResult = {
  transitGatewayConnectPeer?: TransitGatewayConnectPeer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayConnectPeerResultSchema: Schema<CreateTransitGatewayConnectPeerResult> =
  s.object<CreateTransitGatewayConnectPeerResult>(
    {
      transitGatewayConnectPeer: s.optional(s.lazy(() => transitGatewayConnectPeerSchema)),
      _keysMap: {
        transitGatewayConnectPeer: "TransitGatewayConnectPeer",
      },
    },
    { additionalProperties: s.json() },
  );
