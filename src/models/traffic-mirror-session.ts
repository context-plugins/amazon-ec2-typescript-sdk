import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TrafficMirrorSession = {
  /** The ID for the Traffic Mirror session. */
  trafficMirrorSessionId?: string;
  /** The ID of the Traffic Mirror target. */
  trafficMirrorTargetId?: string;
  /** The ID of the Traffic Mirror filter. */
  trafficMirrorFilterId?: string;
  /** The ID of the Traffic Mirror session's network interface. */
  networkInterfaceId?: string;
  /** The ID of the account that owns the Traffic Mirror session. */
  ownerId?: string;
  /**
   * The number of bytes in each packet to mirror. These are the bytes after the VXLAN header. To
   * mirror a subset, set this to the length (in bytes) to mirror. For example, if you set this
   * value to 100, then the first 100 bytes that meet the filter criteria are copied to the target.
   * Do not specify this parameter when you want to mirror the entire packet
   */
  packetLength?: number;
  /**
   * The session number determines the order in which sessions are evaluated when an interface is
   * used by multiple sessions. The first session with a matching filter is the one that mirrors the
   * packets. Valid values are 1-32766.
   */
  sessionNumber?: number;
  /** The virtual network ID associated with the Traffic Mirror session. */
  virtualNetworkId?: number;
  /** The description of the Traffic Mirror session. */
  description?: string;
  /** The tags assigned to the Traffic Mirror session. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficMirrorSessionSchema: Schema<TrafficMirrorSession> = s.object<TrafficMirrorSession>(
  {
    trafficMirrorSessionId: s.optional(s.string()),
    trafficMirrorTargetId: s.optional(s.string()),
    trafficMirrorFilterId: s.optional(s.string()),
    networkInterfaceId: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    packetLength: s.optional(s.int()),
    sessionNumber: s.optional(s.int()),
    virtualNetworkId: s.optional(s.int()),
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      trafficMirrorSessionId: "TrafficMirrorSessionId",
      trafficMirrorTargetId: "TrafficMirrorTargetId",
      trafficMirrorFilterId: "TrafficMirrorFilterId",
      networkInterfaceId: "NetworkInterfaceId",
      ownerId: "OwnerId",
      packetLength: "PacketLength",
      sessionNumber: "SessionNumber",
      virtualNetworkId: "VirtualNetworkId",
      description: "Description",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
