import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The requested liveness detection protocol for the BGP peer. bgp-keepalive: The standard BGP keep
 * alive mechanism (RFC4271) that is stable but may take longer to fail-over in cases of network
 * impact or router failure. bfd: An additional Bidirectional Forwarding Detection (BFD) protocol
 * (RFC5880) that enables fast failover by using more sensitive liveness detection. Defaults to
 * bgp-keepalive.
 */
export const PeerLivenessDetection = {
  Bfd: "bfd",
  BgpKeepalive: "bgp-keepalive",
} as const;
export type PeerLivenessDetection =
  | (typeof PeerLivenessDetection)[keyof typeof PeerLivenessDetection]
  | (string & {});

export const peerLivenessDetectionSchema: EnumSchema<PeerLivenessDetection> =
  s.enumOf<PeerLivenessDetection>(PeerLivenessDetection);
