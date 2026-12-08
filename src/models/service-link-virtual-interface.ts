import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configurationStateAmazonElasticComputeCloudOperationsApiSchema,
  type ConfigurationStateAmazonElasticComputeCloudOperationsApi,
} from "./configuration-state-amazon-elastic-compute-cloud-operations-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type ServiceLinkVirtualInterface = {
  /** The ID of the service link virtual interface. */
  serviceLinkVirtualInterfaceId?: string;
  /** The Amazon Resource Number (ARN) for the service link virtual interface. */
  serviceLinkVirtualInterfaceArn?: string;
  /** The Outpost ID for the service link virtual interface. */
  outpostId?: string;
  /** The Outpost Amazon Resource Number (ARN) for the service link virtual interface. */
  outpostArn?: string;
  /** The ID of the Amazon Web Services account that owns the service link virtual interface.. */
  ownerId?: string;
  /** The IPv4 address assigned to the local gateway virtual interface on the Outpost side. */
  localAddress?: string;
  /** The IPv4 peer address for the service link virtual interface. */
  peerAddress?: string;
  /**
   * The ASN for the Border Gateway Protocol (BGP) associated with the service link virtual
   * interface.
   */
  peerBgpAsn?: number;
  /** The virtual local area network for the service link virtual interface. */
  vlan?: number;
  /** The link aggregation group (LAG) ID for the service link virtual interface. */
  outpostLagId?: string;
  /** The tags associated with the service link virtual interface. */
  tags?: Tag[];
  /** The current state of the service link virtual interface. */
  configurationState?: ConfigurationStateAmazonElasticComputeCloudOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLinkVirtualInterfaceSchema: Schema<ServiceLinkVirtualInterface> =
  s.object<ServiceLinkVirtualInterface>(
    {
      serviceLinkVirtualInterfaceId: s.optional(s.string()),
      serviceLinkVirtualInterfaceArn: s.optional(s.string()),
      outpostId: s.optional(s.string()),
      outpostArn: s.optional(s.string()),
      ownerId: s.optional(s.string()),
      localAddress: s.optional(s.string()),
      peerAddress: s.optional(s.string()),
      peerBgpAsn: s.optional(s.int()),
      vlan: s.optional(s.int()),
      outpostLagId: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      configurationState: s.optional(
        s.lazy(() => configurationStateAmazonElasticComputeCloudOperationsApiSchema),
      ),
      _keysMap: {
        serviceLinkVirtualInterfaceId: "ServiceLinkVirtualInterfaceId",
        serviceLinkVirtualInterfaceArn: "ServiceLinkVirtualInterfaceArn",
        outpostId: "OutpostId",
        outpostArn: "OutpostArn",
        ownerId: "OwnerId",
        localAddress: "LocalAddress",
        peerAddress: "PeerAddress",
        peerBgpAsn: "PeerBgpAsn",
        vlan: "Vlan",
        outpostLagId: "OutpostLagId",
        tags: "Tags",
        configurationState: "ConfigurationState",
      },
    },
    { additionalProperties: s.json() },
  );
