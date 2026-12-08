import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateTrafficMirrorSessionRequest = {
  /** @default "CreateTrafficMirrorSession" */
  action?: "CreateTrafficMirrorSession";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the source network interface. */
  networkInterfaceId: string;
  /** The ID of the Traffic Mirror target. */
  trafficMirrorTargetId: string;
  /** The ID of the Traffic Mirror filter. */
  trafficMirrorFilterId: string;
  /**
   * The number of bytes in each packet to mirror. These are bytes after the VXLAN header. Do not
   * specify this parameter when you want to mirror the entire packet. To mirror a subset of the
   * packet, set this to the length (in bytes) that you want to mirror. For example, if you set this
   * value to 100, then the first 100 bytes that meet the filter criteria are copied to the target.
   * If you do not want to mirror the entire packet, use the PacketLength parameter to specify the
   * number of bytes in each packet to mirror. For sessions with Network Load Balancer (NLB) Traffic
   * Mirror targets the default PacketL
   */
  packetLength?: number;
  /**
   * The session number determines the order in which sessions are evaluated when an interface is
   * used by multiple sessions. The first session with a matching filter is the one that mirrors the
   * packets. Valid values are 1-32766.
   */
  sessionNumber: number;
  /**
   * The VXLAN ID for the Traffic Mirror session. For more information about the VXLAN protocol, see
   * RFC 7348. If you do not specify a VirtualNetworkId, an account-wide unique ID is chosen at
   * random.
   */
  virtualNetworkId?: number;
  /** The description of the Traffic Mirror session. */
  description?: string;
  /** The tags to assign to a Traffic Mirror session. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see How to ensure idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateTrafficMirrorSessionRequestSchema: Schema<ActionCreateTrafficMirrorSessionRequest> =
  s.object<ActionCreateTrafficMirrorSessionRequest>(
    {
      action: s.defaulted(s.literal("CreateTrafficMirrorSession"), "CreateTrafficMirrorSession"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      networkInterfaceId: s.string(),
      trafficMirrorTargetId: s.string(),
      trafficMirrorFilterId: s.string(),
      packetLength: s.optional(s.int()),
      sessionNumber: s.int(),
      virtualNetworkId: s.optional(s.int()),
      description: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        networkInterfaceId: "NetworkInterfaceId",
        trafficMirrorTargetId: "TrafficMirrorTargetId",
        trafficMirrorFilterId: "TrafficMirrorFilterId",
        packetLength: "PacketLength",
        sessionNumber: "SessionNumber",
        virtualNetworkId: "VirtualNetworkId",
        description: "Description",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
