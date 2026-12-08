import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bgpStatusSchema, type BgpStatus } from "./bgp-status.js";

export type TransitGatewayAttachmentBgpConfiguration = {
  /** The transit gateway Autonomous System Number (ASN). */
  transitGatewayAsn?: number;
  /** The peer Autonomous System Number (ASN). */
  peerAsn?: number;
  /** The interior BGP peer IP address for the transit gateway. */
  transitGatewayAddress?: string;
  /** The interior BGP peer IP address for the appliance. */
  peerAddress?: string;
  /** The BGP status. */
  bgpStatus?: BgpStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayAttachmentBgpConfigurationSchema: Schema<TransitGatewayAttachmentBgpConfiguration> =
  s.object<TransitGatewayAttachmentBgpConfiguration>(
    {
      transitGatewayAsn: s.optional(s.int()),
      peerAsn: s.optional(s.int()),
      transitGatewayAddress: s.optional(s.string()),
      peerAddress: s.optional(s.string()),
      bgpStatus: s.optional(s.lazy(() => bgpStatusSchema)),
      _keysMap: {
        transitGatewayAsn: "TransitGatewayAsn",
        peerAsn: "PeerAsn",
        transitGatewayAddress: "TransitGatewayAddress",
        peerAddress: "PeerAddress",
        bgpStatus: "BgpStatus",
      },
    },
    { additionalProperties: s.json() },
  );
