import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The attribute of the network interface. This parameter is required. */
export const AttributeAmazonElasticComputeCloudNetworkInterfaceAttributeApi = {
  Description: "description",
  GroupSet: "groupSet",
  SourceDestCheck: "sourceDestCheck",
  Attachment: "attachment",
  AssociatePublicIpAddress: "associatePublicIpAddress",
} as const;
export type AttributeAmazonElasticComputeCloudNetworkInterfaceAttributeApi =
  | (typeof AttributeAmazonElasticComputeCloudNetworkInterfaceAttributeApi)[keyof typeof AttributeAmazonElasticComputeCloudNetworkInterfaceAttributeApi]
  | (string & {});

export const attributeAmazonElasticComputeCloudNetworkInterfaceAttributeApiSchema: EnumSchema<AttributeAmazonElasticComputeCloudNetworkInterfaceAttributeApi> =
  s.enumOf<AttributeAmazonElasticComputeCloudNetworkInterfaceAttributeApi>(
    AttributeAmazonElasticComputeCloudNetworkInterfaceAttributeApi,
  );
