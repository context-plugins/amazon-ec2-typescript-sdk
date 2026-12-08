import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationStateSchema, type ConfigurationState } from "./configuration-state.js";
import { tagSchema, type Tag } from "./tag.js";

export type LocalGatewayVirtualInterface = {
  /** The ID of the virtual interface. */
  localGatewayVirtualInterfaceId?: string;
  /** The ID of the local gateway. */
  localGatewayId?: string;
  /** The ID of the local gateway virtual interface group. */
  localGatewayVirtualInterfaceGroupId?: string;
  /** The Amazon Resource Number (ARN) of the local gateway virtual interface. */
  localGatewayVirtualInterfaceArn?: string;
  /** The Outpost LAG ID. */
  outpostLagId?: string;
  /** The ID of the VLAN. */
  vlan?: number;
  /** The local address. */
  localAddress?: string;
  /** The peer address. */
  peerAddress?: string;
  /** The Border Gateway Protocol (BGP) Autonomous System Number (ASN) of the local gateway. */
  localBgpAsn?: number;
  /** The peer BGP ASN. */
  peerBgpAsn?: number;
  /** The extended 32-bit ASN of the BGP peer for use with larger ASN values. */
  peerBgpAsnExtended?: number;
  /** The ID of the Amazon Web Services account that owns the local gateway virtual interface. */
  ownerId?: string;
  /** The tags assigned to the virtual interface. */
  tags?: Tag[];
  /** The current state of the local gateway virtual interface. */
  configurationState?: ConfigurationState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localGatewayVirtualInterfaceSchema: Schema<LocalGatewayVirtualInterface> =
  s.object<LocalGatewayVirtualInterface>(
    {
      localGatewayVirtualInterfaceId: s.optional(s.string()),
      localGatewayId: s.optional(s.string()),
      localGatewayVirtualInterfaceGroupId: s.optional(s.string()),
      localGatewayVirtualInterfaceArn: s.optional(s.string()),
      outpostLagId: s.optional(s.string()),
      vlan: s.optional(s.int()),
      localAddress: s.optional(s.string()),
      peerAddress: s.optional(s.string()),
      localBgpAsn: s.optional(s.int()),
      peerBgpAsn: s.optional(s.int()),
      peerBgpAsnExtended: s.optional(s.int()),
      ownerId: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      configurationState: s.optional(s.lazy(() => configurationStateSchema)),
      _keysMap: {
        localGatewayVirtualInterfaceId: "LocalGatewayVirtualInterfaceId",
        localGatewayId: "LocalGatewayId",
        localGatewayVirtualInterfaceGroupId: "LocalGatewayVirtualInterfaceGroupId",
        localGatewayVirtualInterfaceArn: "LocalGatewayVirtualInterfaceArn",
        outpostLagId: "OutpostLagId",
        vlan: "Vlan",
        localAddress: "LocalAddress",
        peerAddress: "PeerAddress",
        localBgpAsn: "LocalBgpAsn",
        peerBgpAsn: "PeerBgpAsn",
        peerBgpAsnExtended: "PeerBgpAsnExtended",
        ownerId: "OwnerId",
        tags: "Tags",
        configurationState: "ConfigurationState",
      },
    },
    { additionalProperties: s.json() },
  );
