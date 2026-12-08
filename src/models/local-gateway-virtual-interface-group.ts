import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configurationStateAmazonElasticComputeCloudLocalGatewayVirtualInterfaceGroupApiSchema,
  type ConfigurationStateAmazonElasticComputeCloudLocalGatewayVirtualInterfaceGroupApi,
} from "./configuration-state-amazon-elastic-compute-cloud-local-gateway-virtual-interface-group-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type LocalGatewayVirtualInterfaceGroup = {
  /** The ID of the virtual interface group. */
  localGatewayVirtualInterfaceGroupId?: string;
  /** The IDs of the virtual interfaces. */
  localGatewayVirtualInterfaceIds?: string[];
  /** The ID of the local gateway. */
  localGatewayId?: string;
  /**
   * The ID of the Amazon Web Services account that owns the local gateway virtual interface group.
   */
  ownerId?: string;
  /** The Autonomous System Number(ASN) for the local Border Gateway Protocol (BGP). */
  localBgpAsn?: number;
  /** The extended 32-bit ASN for the local BGP configuration. */
  localBgpAsnExtended?: number;
  /** The Amazon Resource Number (ARN) of the local gateway virtual interface group. */
  localGatewayVirtualInterfaceGroupArn?: string;
  /** The tags assigned to the virtual interface group. */
  tags?: Tag[];
  /** The current state of the local gateway virtual interface group. */
  configurationState?: ConfigurationStateAmazonElasticComputeCloudLocalGatewayVirtualInterfaceGroupApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localGatewayVirtualInterfaceGroupSchema: Schema<LocalGatewayVirtualInterfaceGroup> =
  s.object<LocalGatewayVirtualInterfaceGroup>(
    {
      localGatewayVirtualInterfaceGroupId: s.optional(s.string()),
      localGatewayVirtualInterfaceIds: s.optional(s.array(s.string())),
      localGatewayId: s.optional(s.string()),
      ownerId: s.optional(s.string()),
      localBgpAsn: s.optional(s.int()),
      localBgpAsnExtended: s.optional(s.int()),
      localGatewayVirtualInterfaceGroupArn: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      configurationState: s.optional(
        s.lazy(() => configurationStateAmazonElasticComputeCloudLocalGatewayVirtualInterfaceGroupApiSchema),
      ),
      _keysMap: {
        localGatewayVirtualInterfaceGroupId: "LocalGatewayVirtualInterfaceGroupId",
        localGatewayVirtualInterfaceIds: "LocalGatewayVirtualInterfaceIds",
        localGatewayId: "LocalGatewayId",
        ownerId: "OwnerId",
        localBgpAsn: "LocalBgpAsn",
        localBgpAsnExtended: "LocalBgpAsnExtended",
        localGatewayVirtualInterfaceGroupArn: "LocalGatewayVirtualInterfaceGroupArn",
        tags: "Tags",
        configurationState: "ConfigurationState",
      },
    },
    { additionalProperties: s.json() },
  );
