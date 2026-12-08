import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteTransitGatewayRouteTableAnnouncementRequest = {
  /** @default "DeleteTransitGatewayRouteTableAnnouncement" */
  action?: "DeleteTransitGatewayRouteTableAnnouncement";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The transit gateway route table ID that's being deleted. */
  transitGatewayRouteTableAnnouncementId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteTransitGatewayRouteTableAnnouncementRequestSchema: Schema<ActionDeleteTransitGatewayRouteTableAnnouncementRequest> =
  s.object<ActionDeleteTransitGatewayRouteTableAnnouncementRequest>(
    {
      action: s.defaulted(
        s.literal("DeleteTransitGatewayRouteTableAnnouncement"),
        "DeleteTransitGatewayRouteTableAnnouncement",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayRouteTableAnnouncementId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayRouteTableAnnouncementId: "TransitGatewayRouteTableAnnouncementId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
