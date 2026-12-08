import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyTransitGatewayMeteringPolicyRequest = {
  /** The ID of the transit gateway metering policy to modify. */
  transitGatewayMeteringPolicyId: string;
  /** The IDs of middlebox attachments to add to the metering policy. */
  addMiddleboxAttachmentIds?: string[];
  /** The IDs of middlebox attachments to remove from the metering policy. */
  removeMiddleboxAttachmentIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyTransitGatewayMeteringPolicyRequestSchema: Schema<ModifyTransitGatewayMeteringPolicyRequest> =
  s.object<ModifyTransitGatewayMeteringPolicyRequest>(
    {
      transitGatewayMeteringPolicyId: s.string(),
      addMiddleboxAttachmentIds: s.optional(s.array(s.string())),
      removeMiddleboxAttachmentIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        transitGatewayMeteringPolicyId: "TransitGatewayMeteringPolicyId",
        addMiddleboxAttachmentIds: "AddMiddleboxAttachmentIds",
        removeMiddleboxAttachmentIds: "RemoveMiddleboxAttachmentIds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
