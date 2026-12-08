import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolAmazonElasticComputeCloudTransitGatewayConnectApiSchema,
  type ProtocolAmazonElasticComputeCloudTransitGatewayConnectApi,
} from "./protocol-amazon-elastic-compute-cloud-transit-gateway-connect-api.js";
import {
  transitGatewayAttachmentBgpConfigurationSchema,
  type TransitGatewayAttachmentBgpConfiguration,
} from "./transit-gateway-attachment-bgp-configuration.js";

export type TransitGatewayConnectPeerConfiguration = {
  /** The Connect peer IP address on the transit gateway side of the tunnel. */
  transitGatewayAddress?: string;
  /** The Connect peer IP address on the appliance side of the tunnel. */
  peerAddress?: string;
  /** The range of interior BGP peer IP addresses. */
  insideCidrBlocks?: string[];
  /** The tunnel protocol. */
  protocol?: ProtocolAmazonElasticComputeCloudTransitGatewayConnectApi;
  /** The BGP configuration details. */
  bgpConfigurations?: TransitGatewayAttachmentBgpConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayConnectPeerConfigurationSchema: Schema<TransitGatewayConnectPeerConfiguration> =
  s.object<TransitGatewayConnectPeerConfiguration>(
    {
      transitGatewayAddress: s.optional(s.string()),
      peerAddress: s.optional(s.string()),
      insideCidrBlocks: s.optional(s.array(s.string())),
      protocol: s.optional(s.lazy(() => protocolAmazonElasticComputeCloudTransitGatewayConnectApiSchema)),
      bgpConfigurations: s.optional(s.array(s.lazy(() => transitGatewayAttachmentBgpConfigurationSchema))),
      _keysMap: {
        transitGatewayAddress: "TransitGatewayAddress",
        peerAddress: "PeerAddress",
        insideCidrBlocks: "InsideCidrBlocks",
        protocol: "Protocol",
        bgpConfigurations: "BgpConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
