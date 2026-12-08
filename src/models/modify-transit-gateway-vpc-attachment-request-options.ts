import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applianceModeSupportVariantVsasqkSchema,
  type ApplianceModeSupportVariantVsasqk,
} from "./appliance-mode-support-variant-vsasqk.js";
import { dnsSupportVariantBgusuySchema, type DnsSupportVariantBgusuy } from "./dns-support-variant-bgusuy.js";
import {
  ipv6SupportModifyTransitGatewayVpcAttachmentRequestOptionsSchema,
  type Ipv6SupportModifyTransitGatewayVpcAttachmentRequestOptions,
} from "./ipv6-support-modify-transit-gateway-vpc-attachment-request-options.js";
import {
  securityGroupReferencingSupportModifyTransitGatewayVpcAttachmentRequestOptionsSchema,
  type SecurityGroupReferencingSupportModifyTransitGatewayVpcAttachmentRequestOptions,
} from "./security-group-referencing-support-modify-transit-gateway-vpc-attachment-request-options.js";

export type ModifyTransitGatewayVpcAttachmentRequestOptions = {
  /** Enable or disable DNS support. The default is enable. */
  dnsSupport?: DnsSupportVariantBgusuy;
  /**
   * Enables you to reference a security group across VPCs attached to a transit gateway to simplify
   * security group management. This option is disabled by default. For more information about
   * security group referencing, see Security group referencing in the Amazon Web Services Transit
   * Gateways Guide.
   */
  securityGroupReferencingSupport?: SecurityGroupReferencingSupportModifyTransitGatewayVpcAttachmentRequestOptions;
  /**
   * Specifies whether IPv6 support is enabled for the attachment. When enabled, the transit gateway
   * network interface receives an IPv6 address. When you enable route propagation, IPv6 VPC CIDRs
   * propagate to the transit gateway route tables. When disabled, the network interface does not
   * receive an IPv6 address, and IPv6 routes do not propagate. The setting does not filter IPv6
   * traffic.
   */
  ipv6Support?: Ipv6SupportModifyTransitGatewayVpcAttachmentRequestOptions;
  /**
   * Enable or disable support for appliance mode. If enabled, a traffic flow between a source and
   * destination uses the same Availability Zone for the VPC attachment for the lifetime of that
   * flow. The default is disable.
   */
  applianceModeSupport?: ApplianceModeSupportVariantVsasqk;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyTransitGatewayVpcAttachmentRequestOptionsSchema: Schema<ModifyTransitGatewayVpcAttachmentRequestOptions> =
  s.object<ModifyTransitGatewayVpcAttachmentRequestOptions>(
    {
      dnsSupport: s.optional(s.lazy(() => dnsSupportVariantBgusuySchema)),
      securityGroupReferencingSupport: s.optional(
        s.lazy(() => securityGroupReferencingSupportModifyTransitGatewayVpcAttachmentRequestOptionsSchema),
      ),
      ipv6Support: s.optional(s.lazy(() => ipv6SupportModifyTransitGatewayVpcAttachmentRequestOptionsSchema)),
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
