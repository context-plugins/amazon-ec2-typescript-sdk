import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateTransitGatewayMeteringPolicyRequest = {
  /** @default "CreateTransitGatewayMeteringPolicy" */
  action?: "CreateTransitGatewayMeteringPolicy";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway for which to create the metering policy. */
  transitGatewayId: string;
  /** The IDs of the middlebox attachments to include in the metering policy. */
  middleboxAttachmentIds?: string[];
  /** The tags to assign to the metering policy. */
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

export const actionCreateTransitGatewayMeteringPolicyRequestSchema: Schema<ActionCreateTransitGatewayMeteringPolicyRequest> =
  s.object<ActionCreateTransitGatewayMeteringPolicyRequest>(
    {
      action: s.defaulted(
        s.literal("CreateTransitGatewayMeteringPolicy"),
        "CreateTransitGatewayMeteringPolicy",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayId: s.string(),
      middleboxAttachmentIds: s.optional(s.array(s.string())),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayId: "TransitGatewayId",
        middleboxAttachmentIds: "MiddleboxAttachmentIds",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
