import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayConnectPeerSchema,
  type TransitGatewayConnectPeer,
} from "./transit-gateway-connect-peer.js";

export type DeleteTransitGatewayConnectPeerResult = {
  transitGatewayConnectPeer?: TransitGatewayConnectPeer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTransitGatewayConnectPeerResultSchema: Schema<DeleteTransitGatewayConnectPeerResult> =
  s.object<DeleteTransitGatewayConnectPeerResult>(
    {
      transitGatewayConnectPeer: s.optional(s.lazy(() => transitGatewayConnectPeerSchema)),
      _keysMap: {
        transitGatewayConnectPeer: "TransitGatewayConnectPeer",
      },
    },
    { additionalProperties: s.json() },
  );
