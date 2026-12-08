import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applianceModeSupportVariantVsasqkSchema,
  type ApplianceModeSupportVariantVsasqk,
} from "./appliance-mode-support-variant-vsasqk.js";
import { dnsSupportVariantBgusuySchema, type DnsSupportVariantBgusuy } from "./dns-support-variant-bgusuy.js";
import {
  ipv6SupportCreateTransitGatewayVpcAttachmentRequestOptionsSchema,
  type Ipv6SupportCreateTransitGatewayVpcAttachmentRequestOptions,
} from "./ipv6-support-create-transit-gateway-vpc-attachment-request-options.js";
import {
  securityGroupReferencingSupportCreateTransitGatewayVpcAttachmentRequestOptionsSchema,
  type SecurityGroupReferencingSupportCreateTransitGatewayVpcAttachmentRequestOptions,
} from "./security-group-referencing-support-create-transit-gateway-vpc-attachment-request-options.js";

export type CreateTransitGatewayVpcAttachmentRequestOptions = {
  /** Enable or disable DNS support. The default is enable. */
  dnsSupport?: DnsSupportVariantBgusuy;
  /**
   * Enables you to reference a security group across VPCs attached to a transit gateway to simplify
   * security group management. This option is set to enable by default. However, at the transit
   * gateway level the default is set to disable. For more information about security group
   * referencing, see Security group referencing in the Amazon Web Services Transit Gateways Guide.
   */
  securityGroupReferencingSupport?: SecurityGroupReferencingSupportCreateTransitGatewayVpcAttachmentRequestOptions;
  /**
   * Specifies whether IPv6 support is enabled for the attachment. When enabled, the transit gateway
   * network interface receives an IPv6 address. When you enable route propagation, IPv6 VPC CIDRs
   * propagate to the transit gateway route tables. When disabled, the network interface does not
   * receive an IPv6 address, and IPv6 routes do not propagate. The setting does not filter IPv6
   * traffic. The default is disable.
   */
  ipv6Support?: Ipv6SupportCreateTransitGatewayVpcAttachmentRequestOptions;
  /**
   * Enable or disable support for appliance mode. If enabled, a traffic flow between a source and
   * destination uses the same Availability Zone for the VPC attachment for the lifetime of that
   * flow. The default is disable.
   */
  applianceModeSupport?: ApplianceModeSupportVariantVsasqk;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayVpcAttachmentRequestOptionsSchema: Schema<CreateTransitGatewayVpcAttachmentRequestOptions> =
  s.object<CreateTransitGatewayVpcAttachmentRequestOptions>(
    {
      dnsSupport: s.optional(s.lazy(() => dnsSupportVariantBgusuySchema)),
      securityGroupReferencingSupport: s.optional(
        s.lazy(() => securityGroupReferencingSupportCreateTransitGatewayVpcAttachmentRequestOptionsSchema),
      ),
      ipv6Support: s.optional(s.lazy(() => ipv6SupportCreateTransitGatewayVpcAttachmentRequestOptionsSchema)),
      applianceModeSupport: s.optional(s.lazy(() => applianceModeSupportVariantVsasqkSchema)),
      _keysMap: {
        dnsSupport: "DnsSupport",
        securityGroupReferencingSupport: "SecurityGroupReferencingSupport",
        ipv6Support: "Ipv6Support",
        applianceModeSupport: "ApplianceModeSupport",
      },
    },
    { additionalProperties: s.json() },
  );
