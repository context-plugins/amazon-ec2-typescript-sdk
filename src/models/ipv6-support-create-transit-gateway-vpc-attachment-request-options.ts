import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether IPv6 support is enabled for the attachment. When enabled, the transit gateway
 * network interface receives an IPv6 address. When you enable route propagation, IPv6 VPC CIDRs
 * propagate to the transit gateway route tables. When disabled, the network interface does not
 * receive an IPv6 address, and IPv6 routes do not propagate. The setting does not filter IPv6
 * traffic. The default is disable.
 */
export const Ipv6SupportCreateTransitGatewayVpcAttachmentRequestOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type Ipv6SupportCreateTransitGatewayVpcAttachmentRequestOptions =
  | (typeof Ipv6SupportCreateTransitGatewayVpcAttachmentRequestOptions)[keyof typeof Ipv6SupportCreateTransitGatewayVpcAttachmentRequestOptions]
  | (string & {});

export const ipv6SupportCreateTransitGatewayVpcAttachmentRequestOptionsSchema: EnumSchema<Ipv6SupportCreateTransitGatewayVpcAttachmentRequestOptions> =
  s.enumOf<Ipv6SupportCreateTransitGatewayVpcAttachmentRequestOptions>(
    Ipv6SupportCreateTransitGatewayVpcAttachmentRequestOptions,
  );
