import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables you to reference a security group across VPCs attached to a transit gateway to simplify
 * security group management. This option is set to enable by default. However, at the transit
 * gateway level the default is set to disable. For more information about security group
 * referencing, see Security group referencing in the Amazon Web Services Transit Gateways Guide.
 */
export const SecurityGroupReferencingSupportCreateTransitGatewayVpcAttachmentRequestOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type SecurityGroupReferencingSupportCreateTransitGatewayVpcAttachmentRequestOptions =
  | (typeof SecurityGroupReferencingSupportCreateTransitGatewayVpcAttachmentRequestOptions)[keyof typeof SecurityGroupReferencingSupportCreateTransitGatewayVpcAttachmentRequestOptions]
  | (string & {});

export const securityGroupReferencingSupportCreateTransitGatewayVpcAttachmentRequestOptionsSchema: EnumSchema<SecurityGroupReferencingSupportCreateTransitGatewayVpcAttachmentRequestOptions> =
  s.enumOf<SecurityGroupReferencingSupportCreateTransitGatewayVpcAttachmentRequestOptions>(
    SecurityGroupReferencingSupportCreateTransitGatewayVpcAttachmentRequestOptions,
  );
