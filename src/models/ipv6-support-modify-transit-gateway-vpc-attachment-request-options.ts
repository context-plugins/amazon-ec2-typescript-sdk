import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether IPv6 support is enabled for the attachment. When enabled, the transit gateway
 * network interface receives an IPv6 address. When you enable route propagation, IPv6 VPC CIDRs
 * propagate to the transit gateway route tables. When disabled, the network interface does not
 * receive an IPv6 address, and IPv6 routes do not propagate. The setting does not filter IPv6
 * traffic.
 */
export const Ipv6SupportModifyTransitGatewayVpcAttachmentRequestOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type Ipv6SupportModifyTransitGatewayVpcAttachmentRequestOptions =
  | (typeof Ipv6SupportModifyTransitGatewayVpcAttachmentRequestOptions)[keyof typeof Ipv6SupportModifyTransitGatewayVpcAttachmentRequestOptions]
  | (string & {});

export const ipv6SupportModifyTransitGatewayVpcAttachmentRequestOptionsSchema: EnumSchema<Ipv6SupportModifyTransitGatewayVpcAttachmentRequestOptions> =
  s.enumOf<Ipv6SupportModifyTransitGatewayVpcAttachmentRequestOptions>(
    Ipv6SupportModifyTransitGatewayVpcAttachmentRequestOptions,
  );
