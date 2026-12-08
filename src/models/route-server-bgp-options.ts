import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  peerLivenessDetectionRouteServerBgpOptionsSchema,
  type PeerLivenessDetectionRouteServerBgpOptions,
} from "./peer-liveness-detection-route-server-bgp-options.js";

export type RouteServerBgpOptions = {
  /**
   * The Border Gateway Protocol (BGP) Autonomous System Number (ASN) for the appliance. Valid
   * values are from 1 to 4294967295. We recommend using a private ASN in the 64512–65534 (16-bit
   * ASN) or 4200000000–4294967294 (32-bit ASN) range.
   */
  peerAsn?: number;
  /**
   * The liveness detection protocol used for the BGP peer. The requested liveness detection
   * protocol for the BGP peer. bgp-keepalive: The standard BGP keep alive mechanism (RFC4271) that
   * is stable but may take longer to fail-over in cases of network impact or router failure. bfd:
   * An additional Bidirectional Forwarding Detection (BFD) protocol (RFC5880) that enables fast
   * failover by using more sensitive liveness detection. Defaults to bgp-keepalive.
   */
  peerLivenessDetection?: PeerLivenessDetectionRouteServerBgpOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeServerBgpOptionsSchema: Schema<RouteServerBgpOptions> = s.object<RouteServerBgpOptions>(
  {
    peerAsn: s.optional(s.int()),
    peerLivenessDetection: s.optional(s.lazy(() => peerLivenessDetectionRouteServerBgpOptionsSchema)),
    _keysMap: {
      peerAsn: "PeerAsn",
      peerLivenessDetection: "PeerLivenessDetection",
    },
  },
  { additionalProperties: s.json() },
);
