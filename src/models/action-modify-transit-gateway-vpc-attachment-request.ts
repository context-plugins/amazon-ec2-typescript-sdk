import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modifyTransitGatewayVpcAttachmentRequestOptionsSchema,
  type ModifyTransitGatewayVpcAttachmentRequestOptions,
} from "./modify-transit-gateway-vpc-attachment-request-options.js";

export type ActionModifyTransitGatewayVpcAttachmentRequest = {
  /** @default "ModifyTransitGatewayVpcAttachment" */
  action?: "ModifyTransitGatewayVpcAttachment";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the attachment. */
  transitGatewayAttachmentId: string;
  /**
   * The IDs of one or more subnets to add. You can specify at most one subnet per Availability
   * Zone.
   */
  addSubnetIds?: string[];
  /** The IDs of one or more subnets to remove. */
  removeSubnetIds?: string[];
  options?: ModifyTransitGatewayVpcAttachmentRequestOptions;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyTransitGatewayVpcAttachmentRequestSchema: Schema<ActionModifyTransitGatewayVpcAttachmentRequest> =
  s.object<ActionModifyTransitGatewayVpcAttachmentRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyTransitGatewayVpcAttachment"),
        "ModifyTransitGatewayVpcAttachment",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayAttachmentId: s.string(),
      addSubnetIds: s.optional(s.array(s.string())),
      removeSubnetIds: s.optional(s.array(s.string())),
      options: s.optional(s.lazy(() => modifyTransitGatewayVpcAttachmentRequestOptionsSchema)),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        addSubnetIds: "AddSubnetIds",
        removeSubnetIds: "RemoveSubnetIds",
        options: "Options",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
