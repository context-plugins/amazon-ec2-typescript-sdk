import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables you to reference a security group across VPCs attached to a transit gateway to simplify
 * security group management. This option is disabled by default. For more information about
 * security group referencing, see Security group referencing in the Amazon Web Services Transit
 * Gateways Guide.
 */
export const SecurityGroupReferencingSupportModifyTransitGatewayVpcAttachmentRequestOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type SecurityGroupReferencingSupportModifyTransitGatewayVpcAttachmentRequestOptions =
  | (typeof SecurityGroupReferencingSupportModifyTransitGatewayVpcAttachmentRequestOptions)[keyof typeof SecurityGroupReferencingSupportModifyTransitGatewayVpcAttachmentRequestOptions]
  | (string & {});

export const securityGroupReferencingSupportModifyTransitGatewayVpcAttachmentRequestOptionsSchema: EnumSchema<SecurityGroupReferencingSupportModifyTransitGatewayVpcAttachmentRequestOptions> =
  s.enumOf<SecurityGroupReferencingSupportModifyTransitGatewayVpcAttachmentRequestOptions>(
    SecurityGroupReferencingSupportModifyTransitGatewayVpcAttachmentRequestOptions,
  );
