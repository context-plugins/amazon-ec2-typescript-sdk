import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetTransitGatewayAttachmentNatConfigurationRequest = {
  /** @default "GetTransitGatewayAttachmentNatConfiguration" */
  action?: "GetTransitGatewayAttachmentNatConfiguration";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway attachment. */
  transitGatewayAttachmentId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetTransitGatewayAttachmentNatConfigurationRequestSchema: Schema<ActionGetTransitGatewayAttachmentNatConfigurationRequest> =
  s.object<ActionGetTransitGatewayAttachmentNatConfigurationRequest>(
    {
      action: s.defaulted(
        s.literal("GetTransitGatewayAttachmentNatConfiguration"),
        "GetTransitGatewayAttachmentNatConfiguration",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayAttachmentId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
