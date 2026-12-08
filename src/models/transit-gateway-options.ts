import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoAcceptSharedAttachmentsTransitGatewayOptionsSchema,
  type AutoAcceptSharedAttachmentsTransitGatewayOptions,
} from "./auto-accept-shared-attachments-transit-gateway-options.js";
import {
  defaultRouteTableAssociationTransitGatewayOptionsSchema,
  type DefaultRouteTableAssociationTransitGatewayOptions,
} from "./default-route-table-association-transit-gateway-options.js";
import {
  defaultRouteTablePropagationTransitGatewayOptionsSchema,
  type DefaultRouteTablePropagationTransitGatewayOptions,
} from "./default-route-table-propagation-transit-gateway-options.js";
import {
  dnsSupportTransitGatewayOptionsSchema,
  type DnsSupportTransitGatewayOptions,
} from "./dns-support-transit-gateway-options.js";
import {
  encryptionSupportAmazonElasticComputeCloudTransitGatewayApiSchema,
  type EncryptionSupportAmazonElasticComputeCloudTransitGatewayApi,
} from "./encryption-support-amazon-elastic-compute-cloud-transit-gateway-api.js";
import { multicastSupportSchema, type MulticastSupport } from "./multicast-support.js";
import {
  securityGroupReferencingSupportTransitGatewayOptionsSchema,
  type SecurityGroupReferencingSupportTransitGatewayOptions,
} from "./security-group-referencing-support-transit-gateway-options.js";
import {
  vpnEcmpSupportTransitGatewayOptionsSchema,
  type VpnEcmpSupportTransitGatewayOptions,
} from "./vpn-ecmp-support-transit-gateway-options.js";

export type TransitGatewayOptions = {
  /**
   * A private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is
   * 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs.
   */
  amazonSideAsn?: number;
  /** The transit gateway CIDR blocks. */
  transitGatewayCidrBlocks?: string[];
  /** Indicates whether attachment requests are automatically accepted. */
  autoAcceptSharedAttachments?: AutoAcceptSharedAttachmentsTransitGatewayOptions;
  /**
   * Indicates whether resource attachments are automatically associated with the default
   * association route table. Enabled by default. Either defaultRouteTableAssociation or
   * defaultRouteTablePropagation must be set to enable for Amazon Web Services Transit Gateway to
   * create the default transit gateway route table.
   */
  defaultRouteTableAssociation?: DefaultRouteTableAssociationTransitGatewayOptions;
  /** The ID of the default association route table. */
  associationDefaultRouteTableId?: string;
  /**
   * Indicates whether resource attachments automatically propagate routes to the default
   * propagation route table. Enabled by default. If defaultRouteTablePropagation is set to enable,
   * Amazon Web Services Transit Gateway creates the default transit gateway route table.
   */
  defaultRouteTablePropagation?: DefaultRouteTablePropagationTransitGatewayOptions;
  /** The ID of the default propagation route table. */
  propagationDefaultRouteTableId?: string;
  /** Indicates whether Equal Cost Multipath Protocol support is enabled. */
  vpnEcmpSupport?: VpnEcmpSupportTransitGatewayOptions;
  /** Indicates whether DNS support is enabled. */
  dnsSupport?: DnsSupportTransitGatewayOptions;
  /**
   * Enables you to reference a security group across VPCs attached to a transit gateway to simplify
   * security group management. This option is disabled by default.
   */
  securityGroupReferencingSupport?: SecurityGroupReferencingSupportTransitGatewayOptions;
  /** Indicates whether multicast is enabled on the transit gateway */
  multicastSupport?: MulticastSupport;
  encryptionSupport?: EncryptionSupportAmazonElasticComputeCloudTransitGatewayApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayOptionsSchema: Schema<TransitGatewayOptions> = s.object<TransitGatewayOptions>(
  {
    amazonSideAsn: s.optional(s.int()),
    transitGatewayCidrBlocks: s.optional(s.array(s.string())),
    autoAcceptSharedAttachments: s.optional(
      s.lazy(() => autoAcceptSharedAttachmentsTransitGatewayOptionsSchema),
    ),
    defaultRouteTableAssociation: s.optional(
      s.lazy(() => defaultRouteTableAssociationTransitGatewayOptionsSchema),
    ),
    associationDefaultRouteTableId: s.optional(s.string()),
    defaultRouteTablePropagation: s.optional(
      s.lazy(() => defaultRouteTablePropagationTransitGatewayOptionsSchema),
    ),
    propagationDefaultRouteTableId: s.optional(s.string()),
    vpnEcmpSupport: s.optional(s.lazy(() => vpnEcmpSupportTransitGatewayOptionsSchema)),
    dnsSupport: s.optional(s.lazy(() => dnsSupportTransitGatewayOptionsSchema)),
    securityGroupReferencingSupport: s.optional(
      s.lazy(() => securityGroupReferencingSupportTransitGatewayOptionsSchema),
    ),
    multicastSupport: s.optional(s.lazy(() => multicastSupportSchema)),
    encryptionSupport: s.optional(
      s.lazy(() => encryptionSupportAmazonElasticComputeCloudTransitGatewayApiSchema),
    ),
    _keysMap: {
      amazonSideAsn: "AmazonSideAsn",
      transitGatewayCidrBlocks: "TransitGatewayCidrBlocks",
      autoAcceptSharedAttachments: "AutoAcceptSharedAttachments",
      defaultRouteTableAssociation: "DefaultRouteTableAssociation",
      associationDefaultRouteTableId: "AssociationDefaultRouteTableId",
      defaultRouteTablePropagation: "DefaultRouteTablePropagation",
      propagationDefaultRouteTableId: "PropagationDefaultRouteTableId",
      vpnEcmpSupport: "VpnEcmpSupport",
      dnsSupport: "DnsSupport",
      securityGroupReferencingSupport: "SecurityGroupReferencingSupport",
      multicastSupport: "MulticastSupport",
      encryptionSupport: "EncryptionSupport",
    },
  },
  { additionalProperties: s.json() },
);
