import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateLocalGatewayVirtualInterfaceRequest = {
  /** @default "CreateLocalGatewayVirtualInterface" */
  action?: "CreateLocalGatewayVirtualInterface";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the local gateway virtual interface group. */
  localGatewayVirtualInterfaceGroupId: string;
  /**
   * References the Link Aggregation Group (LAG) that connects the Outpost to on-premises network
   * devices.
   */
  outpostLagId: string;
  /** The virtual local area network (VLAN) used for the local gateway virtual interface. */
  vlan: number;
  /**
   * The IP address assigned to the local gateway virtual interface on the Outpost side. Only IPv4
   * is supported.
   */
  localAddress: string;
  /** The peer IP address for the local gateway virtual interface. Only IPv4 is supported. */
  peerAddress: string;
  /** The Autonomous System Number (ASN) of the Border Gateway Protocol (BGP) peer. */
  peerBgpAsn?: number;
  /** The tags to apply to a resource when the local gateway virtual interface is being created. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The extended 32-bit ASN of the BGP peer for use with larger ASN values. */
  peerBgpAsnExtended?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateLocalGatewayVirtualInterfaceRequestSchema: Schema<ActionCreateLocalGatewayVirtualInterfaceRequest> =
  s.object<ActionCreateLocalGatewayVirtualInterfaceRequest>(
    {
      action: s.defaulted(
        s.literal("CreateLocalGatewayVirtualInterface"),
        "CreateLocalGatewayVirtualInterface",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      localGatewayVirtualInterfaceGroupId: s.string(),
      outpostLagId: s.string(),
      vlan: s.int(),
      localAddress: s.string(),
      peerAddress: s.string(),
      peerBgpAsn: s.optional(s.int()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      peerBgpAsnExtended: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        localGatewayVirtualInterfaceGroupId: "LocalGatewayVirtualInterfaceGroupId",
        outpostLagId: "OutpostLagId",
        vlan: "Vlan",
        localAddress: "LocalAddress",
        peerAddress: "PeerAddress",
        peerBgpAsn: "PeerBgpAsn",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
        peerBgpAsnExtended: "PeerBgpAsnExtended",
      },
    },
    { additionalProperties: s.json() },
  );
