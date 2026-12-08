import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createTransitGatewayVpcAttachmentRequestOptionsSchema,
  type CreateTransitGatewayVpcAttachmentRequestOptions,
} from "./create-transit-gateway-vpc-attachment-request-options.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateTransitGatewayVpcAttachmentRequest = {
  /** @default "CreateTransitGatewayVpcAttachment" */
  action?: "CreateTransitGatewayVpcAttachment";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway. */
  transitGatewayId: string;
  /** The ID of the VPC. */
  vpcId: string;
  /**
   * The IDs of one or more subnets. You can specify only one subnet per Availability Zone. You must
   * specify at least one subnet, but we recommend that you specify two subnets for better
   * availability. The transit gateway uses one IP address from each specified subnet.
   */
  subnetIds: string[];
  options?: CreateTransitGatewayVpcAttachmentRequestOptions;
  /** The tags to apply to the VPC attachment. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateTransitGatewayVpcAttachmentRequestSchema: Schema<ActionCreateTransitGatewayVpcAttachmentRequest> =
  s.object<ActionCreateTransitGatewayVpcAttachmentRequest>(
    {
      action: s.defaulted(
        s.literal("CreateTransitGatewayVpcAttachment"),
        "CreateTransitGatewayVpcAttachment",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayId: s.string(),
      vpcId: s.string(),
      subnetIds: s.array(s.string()),
      options: s.optional(s.lazy(() => createTransitGatewayVpcAttachmentRequestOptionsSchema)),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayId: "TransitGatewayId",
        vpcId: "VpcId",
        subnetIds: "SubnetIds",
        options: "Options",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
