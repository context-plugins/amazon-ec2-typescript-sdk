import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables you to reference a security group across VPCs attached to a transit gateway to simplify
 * security group management. This option is enabled by default. For more information about security
 * group referencing, see Security group referencing in the Amazon Web Services Transit Gateways
 * Guide.
 */
export const SecurityGroupReferencingSupportAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type SecurityGroupReferencingSupportAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi =
  | (typeof SecurityGroupReferencingSupportAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi)[keyof typeof SecurityGroupReferencingSupportAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi]
  | (string & {});

export const securityGroupReferencingSupportAmazonElasticComputeCloudTransitGatewayVpcAttachmentApiSchema: EnumSchema<SecurityGroupReferencingSupportAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi> =
  s.enumOf<SecurityGroupReferencingSupportAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi>(
    SecurityGroupReferencingSupportAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi,
  );
