import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateVpnGatewaySchema, type StateVpnGateway } from "./state-vpn-gateway.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  typeAmazonElasticComputeCloudVpnGatewayApiSchema,
  type TypeAmazonElasticComputeCloudVpnGatewayApi,
} from "./type-amazon-elastic-compute-cloud-vpn-gateway-api.js";
import { vpcAttachmentSchema, type VpcAttachment } from "./vpc-attachment.js";

export type VpnGateway = {
  /** The private Autonomous System Number (ASN) for the Amazon side of a BGP session. */
  amazonSideAsn?: number;
  /** Any tags assigned to the virtual private gateway. */
  tags?: Tag[];
  /** The ID of the virtual private gateway. */
  vpnGatewayId?: string;
  /** The current state of the virtual private gateway. */
  state?: StateVpnGateway;
  /** The type of VPN connection the virtual private gateway supports. */
  type?: TypeAmazonElasticComputeCloudVpnGatewayApi;
  /**
   * The Availability Zone where the virtual private gateway was created, if applicable. This field
   * may be empty or not returned.
   */
  availabilityZone?: string;
  /** Any VPCs attached to the virtual private gateway. */
  vpcAttachments?: VpcAttachment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpnGatewaySchema: Schema<VpnGateway> = s.object<VpnGateway>(
  {
    amazonSideAsn: s.optional(s.int()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    vpnGatewayId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateVpnGatewaySchema)),
    type: s.optional(s.lazy(() => typeAmazonElasticComputeCloudVpnGatewayApiSchema)),
    availabilityZone: s.optional(s.string()),
    vpcAttachments: s.optional(s.array(s.lazy(() => vpcAttachmentSchema))),
    _keysMap: {
      amazonSideAsn: "AmazonSideAsn",
      tags: "Tags",
      vpnGatewayId: "VpnGatewayId",
      state: "State",
      type: "Type",
      availabilityZone: "AvailabilityZone",
      vpcAttachments: "VpcAttachments",
    },
  },
  { additionalProperties: s.json() },
);
