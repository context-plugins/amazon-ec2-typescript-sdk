import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoAcceptSharedAttachmentsSchema,
  type AutoAcceptSharedAttachments,
} from "./auto-accept-shared-attachments.js";
import {
  defaultRouteTableAssociationSchema,
  type DefaultRouteTableAssociation,
} from "./default-route-table-association.js";
import {
  defaultRouteTablePropagationSchema,
  type DefaultRouteTablePropagation,
} from "./default-route-table-propagation.js";
import { dnsSupportSchema, type DnsSupport } from "./dns-support.js";
import { multicastSupportSchema, type MulticastSupport } from "./multicast-support.js";
import {
  securityGroupReferencingSupportSchema,
  type SecurityGroupReferencingSupport,
} from "./security-group-referencing-support.js";
import { vpnEcmpSupportSchema, type VpnEcmpSupport } from "./vpn-ecmp-support.js";

export type TransitGatewayRequestOptions = {
  /**
   * A private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is
   * 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs. The default is
   * 64512.
   */
  amazonSideAsn?: number;
  /** Enable or disable automatic acceptance of attachment requests. Disabled by default. */
  autoAcceptSharedAttachments?: AutoAcceptSharedAttachments;
  /**
   * Enable or disable automatic association with the default association route table. Enabled by
   * default.
   */
  defaultRouteTableAssociation?: DefaultRouteTableAssociation;
  /**
   * Enable or disable automatic propagation of routes to the default propagation route table.
   * Enabled by default.
   */
  defaultRouteTablePropagation?: DefaultRouteTablePropagation;
  /** Enable or disable Equal Cost Multipath Protocol support. Enabled by default. */
  vpnEcmpSupport?: VpnEcmpSupport;
  /** Enable or disable DNS support. Enabled by default. */
  dnsSupport?: DnsSupport;
  /**
   * Enables you to reference a security group across VPCs attached to a transit gateway to simplify
   * security group management. This option is disabled by default. For more information about
   * security group referencing, see Security group referencing in the Amazon Web Services Transit
   * Gateways Guide.
   */
  securityGroupReferencingSupport?: SecurityGroupReferencingSupport;
  /** Indicates whether multicast is enabled on the transit gateway */
  multicastSupport?: MulticastSupport;
  /**
   * One or more IPv4 or IPv6 CIDR blocks for the transit gateway. Must be a size /24 CIDR block or
   * larger for IPv4, or a size /64 CIDR block or larger for IPv6.
   */
  transitGatewayCidrBlocks?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayRequestOptionsSchema: Schema<TransitGatewayRequestOptions> =
  s.object<TransitGatewayRequestOptions>(
    {
      amazonSideAsn: s.optional(s.int()),
      autoAcceptSharedAttachments: s.optional(s.lazy(() => autoAcceptSharedAttachmentsSchema)),
      defaultRouteTableAssociation: s.optional(s.lazy(() => defaultRouteTableAssociationSchema)),
      defaultRouteTablePropagation: s.optional(s.lazy(() => defaultRouteTablePropagationSchema)),
      vpnEcmpSupport: s.optional(s.lazy(() => vpnEcmpSupportSchema)),
      dnsSupport: s.optional(s.lazy(() => dnsSupportSchema)),
      securityGroupReferencingSupport: s.optional(s.lazy(() => securityGroupReferencingSupportSchema)),
      multicastSupport: s.optional(s.lazy(() => multicastSupportSchema)),
      transitGatewayCidrBlocks: s.optional(s.array(s.string())),
      _keysMap: {
        amazonSideAsn: "AmazonSideAsn",
        autoAcceptSharedAttachments: "AutoAcceptSharedAttachments",
        defaultRouteTableAssociation: "DefaultRouteTableAssociation",
        defaultRouteTablePropagation: "DefaultRouteTablePropagation",
        vpnEcmpSupport: "VpnEcmpSupport",
        dnsSupport: "DnsSupport",
        securityGroupReferencingSupport: "SecurityGroupReferencingSupport",
        multicastSupport: "MulticastSupport",
        transitGatewayCidrBlocks: "TransitGatewayCidrBlocks",
      },
    },
    { additionalProperties: s.json() },
  );
