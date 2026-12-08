import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import {
  transitGatewayConnectRequestBgpOptionsSchema,
  type TransitGatewayConnectRequestBgpOptions,
} from "./transit-gateway-connect-request-bgp-options.js";

export type ActionCreateTransitGatewayConnectPeerRequest = {
  /** @default "CreateTransitGatewayConnectPeer" */
  action?: "CreateTransitGatewayConnectPeer";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Connect attachment. */
  transitGatewayAttachmentId: string;
  /**
   * The peer IP address (GRE outer IP address) on the transit gateway side of the Connect peer,
   * which must be specified from a transit gateway CIDR block. If not specified, Amazon
   * automatically assigns the first available IP address from the transit gateway CIDR block.
   */
  transitGatewayAddress?: string;
  /** The peer IP address (GRE outer IP address) on the appliance side of the Connect peer. */
  peerAddress: string;
  bgpOptions?: TransitGatewayConnectRequestBgpOptions;
  /**
   * The range of inside IP addresses that are used for BGP peering. You must specify a size /29
   * IPv4 CIDR block from the 169.254.0.0/16 range. The first address from the range must be
   * configured on the appliance as the BGP IP address. You can also optionally specify a size /125
   * IPv6 CIDR block from the fd00::/8 range.
   */
  insideCidrBlocks: string[];
  /** The tags to apply to the Connect peer. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateTransitGatewayConnectPeerRequestSchema: Schema<ActionCreateTransitGatewayConnectPeerRequest> =
  s.object<ActionCreateTransitGatewayConnectPeerRequest>(
    {
      action: s.defaulted(s.literal("CreateTransitGatewayConnectPeer"), "CreateTransitGatewayConnectPeer"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayAttachmentId: s.string(),
      transitGatewayAddress: s.optional(s.string()),
      peerAddress: s.string(),
      bgpOptions: s.optional(s.lazy(() => transitGatewayConnectRequestBgpOptionsSchema)),
      insideCidrBlocks: s.array(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        transitGatewayAddress: "TransitGatewayAddress",
        peerAddress: "PeerAddress",
        bgpOptions: "BgpOptions",
        insideCidrBlocks: "InsideCidrBlocks",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
