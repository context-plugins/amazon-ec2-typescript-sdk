import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoAcceptSharedAttachmentsModifyTransitGatewayOptionsSchema,
  type AutoAcceptSharedAttachmentsModifyTransitGatewayOptions,
} from "./auto-accept-shared-attachments-modify-transit-gateway-options.js";
import {
  defaultRouteTableAssociationModifyTransitGatewayOptionsSchema,
  type DefaultRouteTableAssociationModifyTransitGatewayOptions,
} from "./default-route-table-association-modify-transit-gateway-options.js";
import {
  defaultRouteTablePropagationModifyTransitGatewayOptionsSchema,
  type DefaultRouteTablePropagationModifyTransitGatewayOptions,
} from "./default-route-table-propagation-modify-transit-gateway-options.js";
import {
  dnsSupportModifyTransitGatewayOptionsSchema,
  type DnsSupportModifyTransitGatewayOptions,
} from "./dns-support-modify-transit-gateway-options.js";
import {
  encryptionSupportModifyTransitGatewayOptionsSchema,
  type EncryptionSupportModifyTransitGatewayOptions,
} from "./encryption-support-modify-transit-gateway-options.js";
import {
  securityGroupReferencingSupportSchema,
  type SecurityGroupReferencingSupport,
} from "./security-group-referencing-support.js";
import {
  vpnEcmpSupportModifyTransitGatewayOptionsSchema,
  type VpnEcmpSupportModifyTransitGatewayOptions,
} from "./vpn-ecmp-support-modify-transit-gateway-options.js";

export type ModifyTransitGatewayOptions = {
  /**
   * Adds IPv4 or IPv6 CIDR blocks for the transit gateway. Must be a size /24 CIDR block or larger
   * for IPv4, or a size /64 CIDR block or larger for IPv6.
   */
  addTransitGatewayCidrBlocks?: string[];
  /** Removes CIDR blocks for the transit gateway. */
  removeTransitGatewayCidrBlocks?: string[];
  /** Enable or disable Equal Cost Multipath Protocol support. */
  vpnEcmpSupport?: VpnEcmpSupportModifyTransitGatewayOptions;
  /** Enable or disable DNS support. */
  dnsSupport?: DnsSupportModifyTransitGatewayOptions;
  /**
   * Enables you to reference a security group across VPCs attached to a transit gateway to simplify
   * security group management. This option is disabled by default. For more information about
   * security group referencing, see Security group referencing in the Amazon Web Services Transit
   * Gateways Guide.
   */
  securityGroupReferencingSupport?: SecurityGroupReferencingSupport;
  /** Enable or disable automatic acceptance of attachment requests. */
  autoAcceptSharedAttachments?: AutoAcceptSharedAttachmentsModifyTransitGatewayOptions;
  /** Enable or disable automatic association with the default association route table. */
  defaultRouteTableAssociation?: DefaultRouteTableAssociationModifyTransitGatewayOptions;
  /** The ID of the default association route table. */
  associationDefaultRouteTableId?: string;
  /**
   * Indicates whether resource attachments automatically propagate routes to the default
   * propagation route table. Enabled by default. If defaultRouteTablePropagation is set to enable,
   * Amazon Web Services Transit Gateway will create the default transit gateway route table.
   */
  defaultRouteTablePropagation?: DefaultRouteTablePropagationModifyTransitGatewayOptions;
  /** The ID of the default propagation route table. */
  propagationDefaultRouteTableId?: string;
  /**
   * A private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is
   * 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs. The modify ASN
   * operation is not allowed on a transit gateway if it has the following attachments: Dynamic VPN
   * Static VPN Direct Connect Gateway Connect VPN Concentrator Client VPN You must first delete all
   * transit gateway attachments configured prior to modifying the ASN on the transit gateway.
   */
  amazonSideAsn?: number;
  /** Enable or disable encryption support for VPC Encryption Control. */
  encryptionSupport?: EncryptionSupportModifyTransitGatewayOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyTransitGatewayOptionsSchema: Schema<ModifyTransitGatewayOptions> =
  s.object<ModifyTransitGatewayOptions>(
    {
      addTransitGatewayCidrBlocks: s.optional(s.array(s.string())),
      removeTransitGatewayCidrBlocks: s.optional(s.array(s.string())),
      vpnEcmpSupport: s.optional(s.lazy(() => vpnEcmpSupportModifyTransitGatewayOptionsSchema)),
      dnsSupport: s.optional(s.lazy(() => dnsSupportModifyTransitGatewayOptionsSchema)),
      securityGroupReferencingSupport: s.optional(s.lazy(() => securityGroupReferencingSupportSchema)),
      autoAcceptSharedAttachments: s.optional(
        s.lazy(() => autoAcceptSharedAttachmentsModifyTransitGatewayOptionsSchema),
      ),
      defaultRouteTableAssociation: s.optional(
        s.lazy(() => defaultRouteTableAssociationModifyTransitGatewayOptionsSchema),
      ),
      associationDefaultRouteTableId: s.optional(s.string()),
      defaultRouteTablePropagation: s.optional(
        s.lazy(() => defaultRouteTablePropagationModifyTransitGatewayOptionsSchema),
      ),
      propagationDefaultRouteTableId: s.optional(s.string()),
      amazonSideAsn: s.optional(s.int()),
      encryptionSupport: s.optional(s.lazy(() => encryptionSupportModifyTransitGatewayOptionsSchema)),
      _keysMap: {
        addTransitGatewayCidrBlocks: "AddTransitGatewayCidrBlocks",
        removeTransitGatewayCidrBlocks: "RemoveTransitGatewayCidrBlocks",
        vpnEcmpSupport: "VpnEcmpSupport",
        dnsSupport: "DnsSupport",
        securityGroupReferencingSupport: "SecurityGroupReferencingSupport",
        autoAcceptSharedAttachments: "AutoAcceptSharedAttachments",
        defaultRouteTableAssociation: "DefaultRouteTableAssociation",
        associationDefaultRouteTableId: "AssociationDefaultRouteTableId",
        defaultRouteTablePropagation: "DefaultRouteTablePropagation",
        propagationDefaultRouteTableId: "PropagationDefaultRouteTableId",
        amazonSideAsn: "AmazonSideAsn",
        encryptionSupport: "EncryptionSupport",
      },
    },
    { additionalProperties: s.json() },
  );
