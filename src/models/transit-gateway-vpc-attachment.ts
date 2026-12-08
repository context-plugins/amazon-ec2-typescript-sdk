import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudTransitGatewayVpcAttachmentApiSchema,
  type StateAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi,
} from "./state-amazon-elastic-compute-cloud-transit-gateway-vpc-attachment-api.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  transitGatewayVpcAttachmentOptionsSchema,
  type TransitGatewayVpcAttachmentOptions,
} from "./transit-gateway-vpc-attachment-options.js";

export type TransitGatewayVpcAttachment = {
  /** The ID of the attachment. */
  transitGatewayAttachmentId?: string;
  /** The ID of the transit gateway. */
  transitGatewayId?: string;
  /** The ID of the VPC. */
  vpcId?: string;
  /** The ID of the Amazon Web Services account that owns the VPC. */
  vpcOwnerId?: string;
  /** The state of the VPC attachment. Note that the initiating state has been deprecated. */
  state?: StateAmazonElasticComputeCloudTransitGatewayVpcAttachmentApi;
  /** The IDs of the subnets. */
  subnetIds?: string[];
  /** The creation time. */
  creationTime?: Date;
  options?: TransitGatewayVpcAttachmentOptions;
  /** The tags for the VPC attachment. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayVpcAttachmentSchema: Schema<TransitGatewayVpcAttachment> =
  s.object<TransitGatewayVpcAttachment>(
    {
      transitGatewayAttachmentId: s.optional(s.string()),
      transitGatewayId: s.optional(s.string()),
      vpcId: s.optional(s.string()),
      vpcOwnerId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudTransitGatewayVpcAttachmentApiSchema)),
      subnetIds: s.optional(s.array(s.string())),
      creationTime: s.optional(s.dateTime()),
      options: s.optional(s.lazy(() => transitGatewayVpcAttachmentOptionsSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        transitGatewayId: "TransitGatewayId",
        vpcId: "VpcId",
        vpcOwnerId: "VpcOwnerId",
        state: "State",
        subnetIds: "SubnetIds",
        creationTime: "CreationTime",
        options: "Options",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
