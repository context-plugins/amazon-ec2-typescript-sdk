import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransitGatewayConnectRequestBgpOptions = {
  /** The peer Autonomous System Number (ASN). */
  peerAsn?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayConnectRequestBgpOptionsSchema: Schema<TransitGatewayConnectRequestBgpOptions> =
  s.object<TransitGatewayConnectRequestBgpOptions>(
    {
      peerAsn: s.optional(s.int()),
      _keysMap: {
        peerAsn: "PeerAsn",
      },
    },
    { additionalProperties: s.json() },
  );
